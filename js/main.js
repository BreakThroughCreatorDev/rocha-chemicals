(function () {
  'use strict';

  var products = window.ROCA_PRODUCTS || [];
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- Navigation ---------- */
  var header = $('.header');
  var toggle = $('.nav-toggle');
  var dropdown = $('.has-menu');
  var dropdownBtn = $('.menu-toggle');

  function setNav(open) {
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  function setDropdown(open) {
    dropdown.classList.toggle('is-open', open);
    dropdownBtn.setAttribute('aria-expanded', open);
  }

  toggle.addEventListener('click', function () { setNav(!header.classList.contains('is-open')); });
  dropdownBtn.addEventListener('click', function () { setDropdown(!dropdown.classList.contains('is-open')); });
  document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target)) setDropdown(false);
    if (e.target.closest('.nav a')) { setNav(false); setDropdown(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (dropdown.classList.contains('is-open')) { setDropdown(false); dropdownBtn.focus(); }
    else if (header.classList.contains('is-open')) { setNav(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', function () { setNav(false); setDropdown(false); });

  /* ---------- Notices ---------- */
  var toast = $('.toast');
  var toastTimer;
  $$('[data-lang-ar]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      toast.textContent = 'The Arabic version of this site is not available yet.';
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 4000);
    });
  });

  /* ---------- Tables ---------- */
  function buildTable(data, caption, showTradeNames) {
    var table = el('table', { 'class': 'table table--' + data.columns.length });
    table.appendChild(el('caption', { 'class': 'sr-only' }, caption));
    var headRow = el('tr');
    data.columns.forEach(function (c) { headRow.appendChild(el('th', { scope: 'col' }, c)); });
    var thead = el('thead');
    thead.appendChild(headRow);
    table.appendChild(thead);
    var tbody = el('tbody');
    data.rows.forEach(function (row) {
      var tr = el('tr');
      data.columns.forEach(function (col, i) {
        var cell = i === 0 ? el('th', { scope: 'row' }, row[0]) : el('td', { 'data-label': col }, row[i]);
        if (i === 0 && showTradeNames && row[data.columns.length]) {
          cell.appendChild(el('small', {}, row[data.columns.length]));
        }
        tr.appendChild(cell);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    return table;
  }

  /* Home page: category tabs + table */
  var tabList = $('#product-tabs');
  if (tabList) {
    var panel = $('#product-panel');
    var tabs = products.map(function (cat, i) {
      var tab = el('button', { type: 'button', role: 'tab', id: 'tab-' + cat.id, 'aria-controls': 'product-panel' });
      tab.appendChild(el('span', {}, cat.name));
      tab.appendChild(el('span', { 'class': 'count' }, cat.rows.length));
      tab.addEventListener('click', function () { select(i); });
      tabList.appendChild(tab);
      return tab;
    });
    var select = function (index, focus) {
      tabs.forEach(function (t, i) {
        t.setAttribute('aria-selected', i === index);
        t.tabIndex = i === index ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tabs[index].id);
      panel.replaceChildren(buildTable(products[index], products[index].name, false));
      if (focus) tabs[index].focus();
      /* Keep the active chip in view on small screens without moving the page. */
      if (tabList.scrollWidth > tabList.clientWidth) {
        tabList.scrollTo({ left: tabs[index].offsetLeft - parseFloat(getComputedStyle(tabList).paddingLeft), behavior: 'smooth' });
      }
    };
    tabList.addEventListener('keydown', function (e) {
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      var next = { ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select((next + tabs.length) % tabs.length, true);
    });
    select(0);
  }

  /* Products page: every category in full */
  var list = $('#product-list');
  if (list) {
    var jump = $('#product-jump');
    products.forEach(function (cat) {
      jump.appendChild(el('a', { href: '#' + cat.id }, cat.name));
      var group = el('section', { id: cat.id, 'class': 'product-group' });
      group.appendChild(el('h2', {}, cat.name));
      (cat.tables || [cat]).forEach(function (t) {
        if (t.title) group.appendChild(el('h3', {}, t.title));
        group.appendChild(buildTable(t, t.title || cat.name, true));
      });
      list.appendChild(group);
    });
    /* The sections did not exist when the browser first resolved the hash. */
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  /* ---------- Quote form ---------- */
  var form = $('#quote-form');
  if (form) {
    var interest = $('#interest');
    var wanted = new URLSearchParams(location.search).get('interest');
    if (wanted) {
      $$('option', interest).forEach(function (o) { if (o.dataset.key === wanted) o.selected = true; });
    }
    var status = $('#form-status');

    var validate = function (field) {
      var msg = '';
      if (field.validity.valueMissing || (field.required && !field.value.trim())) msg = field.dataset.required;
      else if (field.validity.typeMismatch) msg = 'Enter an email address like name@company.com.';
      field.setAttribute('aria-invalid', !!msg);
      document.getElementById(field.id + '-error').textContent = msg;
      return !msg;
    };
    var required = $$('[required]', form);
    required.forEach(function (f) {
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') validate(f); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = required.filter(function (f) { return !validate(f); });
      if (bad.length) { status.textContent = ''; bad[0].focus(); return; }
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var body = [
        ['Name', v('name')], ['Company', v('company')], ['Email', v('email')], ['Phone', v('phone')],
        ['Business line', v('interest')], ['Delivery location', v('location')]
      ].filter(function (p) { return p[1]; }).map(function (p) { return p[0] + ': ' + p[1]; }).join('\n') +
        '\n\n' + v('message');
      window.location.href = 'mailto:info@rocachemicals.com?subject=' +
        encodeURIComponent('Quote request: ' + v('interest')) + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
      status.textContent = 'Your email app should now be open with the request filled in. Press send there to finish. If nothing opened, write to info@rocachemicals.com or call +968 76004533.';
    });
  }
})();

// JavaScriptは最小限（フェードイン / ハンバーガー / フォーム検証のみ）
document.addEventListener('DOMContentLoaded', function () {

  // フェードイン（出現時のみ・控えめ）
  var targets = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    targets.forEach(function (el) { observer.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ハンバーガーメニュー開閉
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('globalNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('is-open');
      nav.classList.toggle('is-open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.classList.remove('is-open');
        nav.classList.remove('is-open');
      });
    });
  }

  // お問い合わせフォーム（プロトタイプ: 検証OKでサンクスページへ。
  // STUDIO移植時はSTUDIO標準フォームに置き換える）
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('[data-required]').forEach(function (field) {
        var group = field.closest('.form-group');
        var msg = group.querySelector('.form-error');
        var isEmpty = !field.value.trim();
        var isBadEmail = field.type === 'email' && field.value.trim() &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        if (isEmpty || isBadEmail) {
          group.classList.add('has-error');
          if (msg) msg.textContent = isBadEmail ? 'メールアドレスの形式が正しくありません。' : 'こちらは必須項目です。';
          valid = false;
        } else {
          group.classList.remove('has-error');
        }
      });
      if (valid) {
        window.location.href = 'thanks.html';
      } else {
        var firstError = form.querySelector('.has-error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
});

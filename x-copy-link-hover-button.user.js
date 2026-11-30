// ==UserScript==
// @name         X 帖子一键复制链接（悬浮按钮版）
// @name:en      One-click Copy Link for X Posts (Hover Button)
// @namespace    jacky.x.copylink
// @version      2.0
// @description  鼠标悬停在 X（Twitter）瀑布流的帖子上，右上角出现小按钮，点击即可复制该帖子的链接
// @description:en  Hover over a post on X (Twitter), then click the button at its top-right corner to copy the post link.
// @match        https://x.com/*
// @match        https://twitter.com/*
// @grant        none
// @license      MIT
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  window.__x_copylink_loaded__ = true;
  console.log('[x_copy_link] 脚本已加载（悬浮按钮版）');

  let currentArticle = null;
  let btn = null;

  function createButton() {
    const b = document.createElement('div');
    b.textContent = '🔗';
    b.title = '复制这条帖子的链接';
    b.style.position = 'absolute';
    b.style.zIndex = '2147483647';
    b.style.width = '28px';
    b.style.height = '28px';
    b.style.lineHeight = '28px';
    b.style.textAlign = 'center';
    b.style.fontSize = '15px';
    b.style.borderRadius = '50%';
    b.style.background = '#1d9bf0';
    b.style.color = '#fff';
    b.style.cursor = 'pointer';
    b.style.boxShadow = '0 2px 6px rgba(0,0,0,0.35)';
    b.style.display = 'none';
    b.style.userSelect = 'none';
    document.body.appendChild(b);
    return b;
  }

  function getTweetUrlFromArticle(article) {
    if (!article) return null;
    const timeEl = article.querySelector('time');
    const linkEl = timeEl ? timeEl.closest('a[href*="/status/"]') : null;
    if (linkEl && linkEl.href) return linkEl.href;
    const fallback = article.querySelector('a[href*="/status/"]');
    return fallback ? fallback.href : null;
  }

  function showToast(text, ok = true) {
    const toast = document.createElement('div');
    toast.textContent = text;
    toast.style.position = 'fixed';
    toast.style.bottom = '32px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.zIndex = '2147483647';
    toast.style.padding = '8px 16px';
    toast.style.borderRadius = '8px';
    toast.style.fontSize = '14px';
    toast.style.fontFamily = 'sans-serif';
    toast.style.color = '#fff';
    toast.style.background = ok ? 'rgba(29,155,240,0.95)' : 'rgba(224,36,36,0.95)';
    toast.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
    toast.style.transition = 'opacity 0.3s';
    toast.style.pointerEvents = 'none';
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; }, 1200);
    setTimeout(() => toast.remove(), 1600);
  }

  function positionButton(article) {
    if (!btn || !article) return;
    const rect = article.getBoundingClientRect();
    btn.style.top = (window.scrollY + rect.top + 8) + 'px';
    btn.style.left = (window.scrollX + rect.right - 36) + 'px';
    btn.style.display = 'block';
  }

  function hideButton() {
    if (btn) btn.style.display = 'none';
  }

  document.addEventListener('mouseover', (e) => {
    const article = e.target.closest('article[data-testid="tweet"]');
    if (article) {
      currentArticle = article;
      positionButton(article);
    }
  }, true);

  // 鼠标移出帖子卡片且不是移到按钮上时才隐藏，避免按钮闪烁消失
  document.addEventListener('mouseout', (e) => {
    const toArticle = e.relatedTarget && e.relatedTarget.closest
      ? e.relatedTarget.closest('article[data-testid="tweet"]')
      : null;
    const toButton = e.relatedTarget === btn;
    if (!toArticle && !toButton) {
      hideButton();
    }
  }, true);

  window.addEventListener('scroll', () => {
    if (currentArticle && btn && btn.style.display !== 'none') {
      positionButton(currentArticle);
    }
  }, true);

  function copyCurrentLink() {
    const url = getTweetUrlFromArticle(currentArticle);
    if (!url) {
      showToast('没找到这条帖子的链接', false);
      return;
    }
    navigator.clipboard.writeText(url).then(() => {
      showToast('已复制链接 ✓  可以切到 Muse 粘贴了');
      console.log('[x_copy_link] 已复制:', url);
    }).catch((err) => {
      showToast('复制失败，请检查浏览器剪贴板权限', false);
      console.error('[x_copy_link] 复制失败:', err);
    });
  }

  btn = createButton();
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    copyCurrentLink();
  });
  // 鼠标移到按钮上时不要隐藏按钮
  btn.addEventListener('mouseover', () => {
    btn.style.display = 'block';
  });

  // 同时保留快捷键 Alt+C 作为备用方式
  window.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === 'c') {
      copyCurrentLink();
      e.preventDefault();
    }
  }, true);

})();

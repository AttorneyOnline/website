(function () {
  var PAGE_SIZE = 4;
  var feed = document.getElementById('blog-feed-list');
  var posts = feed ? Array.prototype.slice.call(feed.querySelectorAll('.blog-summary')) : [];
  var loadWrap = document.getElementById('blog-load-more-wrap');
  var loadBtn = document.getElementById('blog-load-more');
  var sentinel = document.getElementById('blog-scroll-sentinel');
  var statusEl = document.getElementById('blog-feed-status');
  var activeFilter = document.getElementById('blog-active-filter');
  var activeFilterLabel = document.getElementById('blog-active-filter-label');
  var clearBtn = document.getElementById('blog-clear-filter');
  var sidebar = document.getElementById('blog-sidebar');
  var archiveToggle = document.getElementById('blog-archive-toggle');
  var sortButtons = document.querySelectorAll('.blog-sort-btn');
  var panels = document.querySelectorAll('.blog-archive-panel');
  var isIndex = !!feed;

  var filter = { year: null, month: null, number: null };
  var visibleCount = PAGE_SIZE;

  function matchesFilter(post) {
    if (filter.number != null) {
      return post.getAttribute('data-number') === String(filter.number);
    }
    if (filter.year && post.getAttribute('data-year') !== filter.year) return false;
    if (filter.month && post.getAttribute('data-month') !== filter.month) return false;
    return true;
  }

  function filteredPosts() {
    return posts.filter(matchesFilter);
  }

  function updateFilterLabel() {
    if (!activeFilter || !activeFilterLabel || !clearBtn) return;
    var hasFilter = filter.year || filter.month || filter.number != null;
    if (!hasFilter) {
      activeFilter.hidden = true;
      clearBtn.hidden = true;
      return;
    }
    var label = 'Showing: ';
    if (filter.number != null) label += 'Post #' + filter.number;
    else if (filter.month) {
      var sample = filteredPosts()[0];
      var monthName = sample ? sample.getAttribute('data-month-label') : filter.month;
      label += monthName + ' ' + filter.year;
    } else label += filter.year;
    activeFilterLabel.textContent = label;
    activeFilter.hidden = false;
    clearBtn.hidden = false;
  }

  function closeMobileSidebar() {
    if (!sidebar || !window.matchMedia('(max-width: 991.98px)').matches) return;
    sidebar.classList.remove('is-open');
    if (archiveToggle) archiveToggle.setAttribute('aria-expanded', 'false');
  }

  function render() {
    if (!isIndex) return;
    var matched = filteredPosts();
    var show = matched.slice(0, visibleCount);

    posts.forEach(function (post) {
      post.hidden = true;
    });
    show.forEach(function (post) {
      post.hidden = false;
    });

    var remaining = matched.length - show.length;
    if (loadWrap && loadBtn) {
      if (remaining > 0) {
        loadWrap.hidden = false;
        loadBtn.textContent = 'Load more (' + remaining + ')';
      } else {
        loadWrap.hidden = true;
      }
    }

    if (statusEl) {
      statusEl.textContent = matched.length === 0 ? 'No posts match this filter.' : '';
    }

    updateFilterLabel();
  }

  function setFilter(next) {
    if (!isIndex) return;
    filter = next;
    visibleCount = PAGE_SIZE;
    render();
    closeMobileSidebar();
  }

  function clearFilter() {
    setFilter({ year: null, month: null, number: null });
  }

  sortButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-mode');
      sortButtons.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      panels.forEach(function (panel) {
        var show = panel.getAttribute('data-panel') === mode;
        panel.classList.toggle('is-active', show);
        panel.hidden = !show;
      });
    });
  });

  document.querySelectorAll('[data-filter-year]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!isIndex) return;
      setFilter({
        year: el.getAttribute('data-filter-year'),
        month: el.getAttribute('data-filter-month') || null,
        number: null
      });
    });
  });

  document.querySelectorAll('[data-filter-number]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (!isIndex) return;
      e.preventDefault();
      setFilter({
        year: null,
        month: null,
        number: el.getAttribute('data-filter-number')
      });
    });
  });

  if (clearBtn) clearBtn.addEventListener('click', clearFilter);
  if (loadBtn) {
    loadBtn.addEventListener('click', function () {
      visibleCount += PAGE_SIZE;
      render();
    });
  }

  if (archiveToggle && sidebar) {
    archiveToggle.addEventListener('click', function () {
      var open = sidebar.classList.toggle('is-open');
      archiveToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  if (isIndex && 'IntersectionObserver' in window && sentinel) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || !loadWrap || loadWrap.hidden) return;
        visibleCount += PAGE_SIZE;
        render();
      });
    }, { rootMargin: '200px 0px' });
    observer.observe(sentinel);
  }

  if (isIndex) {
    document.body.classList.add('blog-index');
    render();
  }
})();

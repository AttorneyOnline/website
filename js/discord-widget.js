(function () {
  var GUILD_ID = '278529040497770496';
  var FALLBACK_INVITE = 'https://discord.gg/wWvQ3pw';
  var REFRESH_MS = 60000;
  var MAX_MEMBERS = 100;

  var root = document.getElementById('ao-discord-widget');
  if (!root) return;

  var bannerUrl = root.getAttribute('data-banner-url') || '/img/c2.png';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function statusRank(status) {
    if (status === 'online') return 0;
    if (status === 'idle') return 1;
    if (status === 'dnd') return 2;
    return 3;
  }

  function sortedMembers(members) {
    return (members || []).slice().sort(function (a, b) {
      var rank = statusRank(a.status) - statusRank(b.status);
      if (rank !== 0) return rank;
      return String(a.username || '').localeCompare(String(b.username || ''));
    }).slice(0, MAX_MEMBERS);
  }

  function render(data) {
    var invite = data.instant_invite || FALLBACK_INVITE;
    var members = data.members || [];
    var presence = data.presence_count || members.length;
    var memberList = sortedMembers(members);

    var membersHtml = memberList.map(function (member, index) {
      var status = member.status || 'offline';
      var lazy = index > 8 ? ' loading="lazy"' : '';
      return (
        '<li class="ao-dw-member">' +
          '<div class="ao-dw-member-avatar-wrap">' +
            '<img class="ao-dw-member-avatar" src="' + escapeHtml(member.avatar_url) + '" alt="" width="24" height="24"' + lazy + '>' +
            '<span class="ao-dw-status ao-dw-status-' + escapeHtml(status) + '"></span>' +
          '</div>' +
          '<p class="ao-dw-member-name">' + escapeHtml(member.username) + '</p>' +
        '</li>'
      );
    }).join('');

    if (!membersHtml) {
      membersHtml = '<li class="ao-dw-member ao-dw-member-empty">Nobody online</li>';
    }

    root.innerHTML =
      '<div class="ao-dw-card">' +
        '<div class="ao-dw-header">' +
          '<div class="ao-dw-brand">' +
            '<svg class="ao-dw-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>' +
            '<div>' +
              '<p class="ao-dw-server">' + escapeHtml(data.name || 'Attorney Online') + '</p>' +
              '<p class="ao-dw-online"><span class="ao-dw-online-dot"></span>' + presence.toLocaleString() + ' online</p>' +
            '</div>' +
          '</div>' +
          '<a class="ao-dw-join" href="' + escapeHtml(invite) + '" target="_blank" rel="noopener noreferrer">Join</a>' +
        '</div>' +
        '<div class="ao-dw-body">' +
          '<div class="ao-dw-grid">' +
            '<a class="ao-dw-banner" href="' + escapeHtml(invite) + '" target="_blank" rel="noopener noreferrer">' +
              '<img class="ao-dw-banner-image" src="' + escapeHtml(bannerUrl) + '" alt="">' +
              '<div class="ao-dw-banner-overlay">' +
                '<p class="ao-dw-banner-title">JOIN OUR COMMUNITY</p>' +
                '<p class="ao-dw-banner-copy">Cases, news, art, memes.</p>' +
              '</div>' +
            '</a>' +
            '<div class="ao-dw-panel">' +
              '<p class="ao-dw-label">Online · ' + presence.toLocaleString() + '</p>' +
              '<ul class="ao-dw-members">' + membersHtml + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderError() {
    root.innerHTML =
      '<div class="ao-dw-card ao-dw-card-error">' +
        '<p class="ao-dw-error-title">Discord status unavailable</p>' +
        '<a class="ao-dw-join" href="' + FALLBACK_INVITE + '" target="_blank" rel="noopener noreferrer">Join Discord</a>' +
      '</div>';
  }

  function fetchJson(url) {
    return fetch(url, { credentials: 'omit', cache: 'no-store' }).then(function (response) {
      if (!response.ok) throw new Error('failed');
      return response.json();
    });
  }

  function load() {
    var remote = 'https://discord.com/api/guilds/' + GUILD_ID + '/widget.json';
    var local = root.getAttribute('data-status-url') || '/discord-status.json';

    fetchJson(remote)
      .catch(function () { return fetchJson(local); })
      .then(render)
      .catch(renderError);
  }

  root.innerHTML = '<div class="ao-dw-card ao-dw-loading">Loading…</div>';
  load();
  setInterval(load, REFRESH_MS);
})();

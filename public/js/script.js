document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const postTextarea = document.getElementById('post-textarea');
    const feedContainer = document.getElementById('feed-container');

    let arrayPostingan = JSON.parse(localStorage.getItem('socialFeedData')) || [];

    function renderFeed() {
        if (!feedContainer) return;
        feedContainer.innerHTML = '';

        if (arrayPostingan.length === 0) {
            feedContainer.innerHTML = `
                <div class="text-center text-muted py-5 border rounded-3 bg-light">
                    <i class="bi bi-chat-left-dots fs-1 d-block mb-2 text-secondary"></i>
                    <p class="mb-0">Belum ada postingan. Jadilah yang pertama menyapa dunia, Jon!</p>
                </div>
            `;
            return;
        }

        feedContainer.innerHTML = arrayPostingan.map(post => {
            return `
                <div class="card border-0 border-bottom rounded-0 p-3 hover-post">
                    <div class="d-flex">
                        <img src="${post.userAvatar}" class="rounded-circle me-3" width="50" height="50" onerror="this.src='https://via.placeholder.com/50'">
                        <div class="w-100">
                            <div class="d-flex align-items-center mb-1">
                                <span class="fw-bold text-dark me-2">${post.userName}</span>
                                <span class="text-muted small me-2">${post.userHandle}</span>
                                <span class="text-muted small">&middot; ${post.timeAgo}</span>
                            </div>
                            <p class="text-dark fs-6 mb-2" style="white-space: pre-line;">${post.content}</p>
                            <div class="d-flex justify-content-between text-muted w-75 small">
                                <div class="cursor-pointer"><i class="bi bi-chat me-2"></i>0</div>
                                <div class="cursor-pointer"><i class="bi bi-arrow-repeat me-2"></i>0</div>
                                <div class="cursor-pointer text-danger-hover"><i class="bi bi-heart me-2"></i>0</div>
                                <div class="cursor-pointer"><i class="bi bi-share"></i></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderFeed();

    if (postForm) {
        postForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const kontenTeks = postTextarea.value.trim();

            if (kontenTeks === '') {
                alert('Waduh Jon! Kotak postingannya diisi dulu dong, jangan dikirim kosong.');
                return;
            }

            const postinganBaru = {
                id: Date.now(),
                content: kontenTeks,
                userName: 'Monkey D. Jon',
                userHandle: '@kingofcode',
                userAvatar: '/images/luffy.jpg',
                timeAgo: 'Just now'
            };

            arrayPostingan.unshift(postinganBaru);

            localStorage.setItem('socialFeedData', JSON.stringify(arrayPostingan));

            renderFeed();
            postForm.reset();
        });
    }
});
// BlogHub Application - Main JavaScript File

class BlogHub {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.posts = [];
        this.currentView = 'auth';
        
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        try {
            this.loadData();
            this.initializeDemoData();
            this.bindEvents();
            this.checkUserSession();
        } catch (error) {
            console.error('Initialization error:', error);
        }
    }

    // Data Management
    loadData() {
        try {
            // Load users from localStorage
            const storedUsers = localStorage.getItem('bloghub_users');
            if (storedUsers) {
                this.users = JSON.parse(storedUsers);
            }

            // Load posts from localStorage
            const storedPosts = localStorage.getItem('bloghub_posts');
            if (storedPosts) {
                this.posts = JSON.parse(storedPosts);
            }

            // Load current session
            const currentSession = localStorage.getItem('bloghub_session');
            if (currentSession) {
                this.currentUser = JSON.parse(currentSession);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }

    saveData() {
        try {
            localStorage.setItem('bloghub_users', JSON.stringify(this.users));
            localStorage.setItem('bloghub_posts', JSON.stringify(this.posts));
            if (this.currentUser) {
                localStorage.setItem('bloghub_session', JSON.stringify(this.currentUser));
            }
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }

    initializeDemoData() {
        // Initialize demo users if no users exist
        if (this.users.length === 0) {
            const demoUsers = [
                {
                    username: "john_doe", 
                    password: "password123",
                    dateJoined: "2025-10-01"
                },
                {
                    username: "jane_smith",
                    password: "mypassword", 
                    dateJoined: "2025-10-05"
                }
            ];
            this.users = demoUsers;
        }

        // Initialize demo posts if no posts exist
        if (this.posts.length === 0) {
            const demoPosts = [
                {
                    id: this.generateId(),
                    title: "Welcome to Our Blogging Platform",
                    content: "This is the first post on our amazing blogging platform. Here you can share your thoughts, ideas, and stories with the world. The platform supports rich text content and has a clean, modern interface that makes reading and writing a pleasure. Whether you're a seasoned blogger or just starting out, this platform provides all the tools you need to express yourself.",
                    author: "john_doe",
                    datePosted: "2025-10-08T10:30:00Z"
                },
                {
                    id: this.generateId(),
                    title: "Tips for Writing Engaging Blog Posts",
                    content: "Writing engaging blog posts is both an art and a science. Here are some key tips: Start with a compelling headline that grabs attention. Use short paragraphs and bullet points to improve readability. Include personal anecdotes to connect with your readers. Always proofread before publishing. Most importantly, write about topics you're passionate about - your enthusiasm will shine through and engage your audience.",
                    author: "jane_smith",
                    datePosted: "2025-10-07T14:45:00Z"
                },
                {
                    id: this.generateId(),
                    title: "The Future of Web Development", 
                    content: "Web development continues to evolve at a rapid pace. New frameworks, tools, and best practices emerge regularly. As developers, it's important to stay updated with the latest trends while also mastering the fundamentals. Technologies like AI integration, progressive web apps, and improved accessibility features are shaping the future of how we build web applications.",
                    author: "john_doe",
                    datePosted: "2025-10-06T09:15:00Z"
                }
            ];
            this.posts = demoPosts;
        }

        this.saveData();
    }

    generateId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }

    // Event Binding
    bindEvents() {
        try {
            // Auth form events
            const showSignup = document.getElementById('show-signup');
            const showLogin = document.getElementById('show-login');
            const loginForm = document.getElementById('login-form-element');
            const signupForm = document.getElementById('signup-form-element');

            if (showSignup) {
                showSignup.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showSignupForm();
                });
            }

            if (showLogin) {
                showLogin.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showLoginForm();
                });
            }

            if (loginForm) {
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleLogin();
                });
            }

            if (signupForm) {
                signupForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleSignup();
                });
            }

            // Main app events - Use both click and preventDefault for buttons
            const newPostBtn = document.getElementById('new-post-btn');
            const logoutBtn = document.getElementById('logout-btn');
            const cancelPost = document.getElementById('cancel-post');
            const backToDashboard = document.getElementById('back-to-dashboard');

            if (newPostBtn) {
                newPostBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.showNewPostForm();
                });
            }

            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.handleLogout();
                });
                
                // Also add mousedown event as backup
                logoutBtn.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    setTimeout(() => this.handleLogout(), 100);
                });
            }

            if (cancelPost) {
                cancelPost.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showDashboard();
                });
            }

            if (backToDashboard) {
                backToDashboard.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showDashboard();
                });
            }

            // Post form events
            const newPostForm = document.getElementById('new-post-form');
            const previewPost = document.getElementById('preview-post');
            const closePreview = document.getElementById('close-preview');

            if (newPostForm) {
                newPostForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleNewPost();
                });
            }

            if (previewPost) {
                previewPost.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showPreview();
                });
            }

            if (closePreview) {
                closePreview.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.hidePreview();
                });
            }

            // Character counters
            const postTitle = document.getElementById('post-title');
            const postContent = document.getElementById('post-content');

            if (postTitle) {
                postTitle.addEventListener('input', (e) => {
                    this.updateCharCounter('title-counter', e.target.value, 100);
                });
            }

            if (postContent) {
                postContent.addEventListener('input', (e) => {
                    this.updateCharCounter('content-counter', e.target.value, 5000);
                });
            }

            // Modal close on backdrop click
            const previewModal = document.getElementById('preview-modal');
            if (previewModal) {
                previewModal.addEventListener('click', (e) => {
                    if (e.target.id === 'preview-modal') {
                        this.hidePreview();
                    }
                });
            }

            // Logo click to dashboard
            const logo = document.querySelector('.logo');
            if (logo) {
                logo.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (this.currentUser && this.currentView !== 'dashboard') {
                        this.showDashboard();
                    }
                });
                logo.style.cursor = 'pointer';
            }
        } catch (error) {
            console.error('Error binding events:', error);
        }
    }

    // Authentication
    checkUserSession() {
        if (this.currentUser) {
            this.showMainApp();
        } else {
            this.showAuthSection();
        }
    }

    handleLogin() {
        try {
            const usernameInput = document.getElementById('login-username');
            const passwordInput = document.getElementById('login-password');
            const errorElement = document.getElementById('login-error');

            if (!usernameInput || !passwordInput || !errorElement) {
                console.error('Login form elements not found');
                return;
            }

            const username = usernameInput.value.trim();
            const password = passwordInput.value;

            // Clear previous errors
            errorElement.classList.add('hidden');

            // Validation
            if (!username || !password) {
                this.showError(errorElement, 'Please fill in all fields');
                return;
            }

            // Find user
            const user = this.users.find(u => u.username === username && u.password === password);
            if (!user) {
                this.showError(errorElement, 'Invalid username or password');
                return;
            }

            // Login successful
            this.currentUser = user;
            this.saveData();
            this.showMainApp();
        } catch (error) {
            console.error('Login error:', error);
            const errorElement = document.getElementById('login-error');
            if (errorElement) {
                this.showError(errorElement, 'An error occurred during login');
            }
        }
    }

    handleSignup() {
        try {
            const usernameInput = document.getElementById('signup-username');
            const passwordInput = document.getElementById('signup-password');
            const confirmInput = document.getElementById('signup-confirm');
            const errorElement = document.getElementById('signup-error');

            if (!usernameInput || !passwordInput || !confirmInput || !errorElement) {
                console.error('Signup form elements not found');
                return;
            }

            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            const confirmPassword = confirmInput.value;

            // Clear previous errors
            errorElement.classList.add('hidden');

            // Validation
            if (!username || !password || !confirmPassword) {
                this.showError(errorElement, 'Please fill in all fields');
                return;
            }

            if (username.length < 3 || username.length > 20) {
                this.showError(errorElement, 'Username must be between 3 and 20 characters');
                return;
            }

            if (password.length < 6) {
                this.showError(errorElement, 'Password must be at least 6 characters');
                return;
            }

            if (password !== confirmPassword) {
                this.showError(errorElement, 'Passwords do not match');
                return;
            }

            // Check if username already exists
            if (this.users.find(u => u.username === username)) {
                this.showError(errorElement, 'Username already exists');
                return;
            }

            // Create new user
            const newUser = {
                username: username,
                password: password,
                dateJoined: new Date().toISOString().split('T')[0]
            };

            this.users.push(newUser);
            this.currentUser = newUser;
            this.saveData();
            this.showMainApp();
        } catch (error) {
            console.error('Signup error:', error);
            const errorElement = document.getElementById('signup-error');
            if (errorElement) {
                this.showError(errorElement, 'An error occurred during signup');
            }
        }
    }

    handleLogout() {
        try {
            console.log('Logout clicked'); // Debug log
            
            if (confirm('Are you sure you want to logout?')) {
                // Clear current user
                this.currentUser = null;
                
                // Remove session from localStorage
                localStorage.removeItem('bloghub_session');
                
                // Clear forms
                const loginForm = document.getElementById('login-form-element');
                const signupForm = document.getElementById('signup-form-element');
                const newPostForm = document.getElementById('new-post-form');
                
                if (loginForm) {
                    loginForm.reset();
                    // Clear any error messages
                    const loginError = document.getElementById('login-error');
                    if (loginError) loginError.classList.add('hidden');
                }
                if (signupForm) {
                    signupForm.reset();
                    // Clear any error messages
                    const signupError = document.getElementById('signup-error');
                    if (signupError) signupError.classList.add('hidden');
                }
                if (newPostForm) {
                    newPostForm.reset();
                    this.updateCharCounter('title-counter', '', 100);
                    this.updateCharCounter('content-counter', '', 5000);
                }
                
                // Clear any draft
                localStorage.removeItem('bloghub_draft');
                
                // Show auth section
                this.showAuthSection();
                
                // Ensure we're on the login form by default
                this.showLoginForm();
                
                console.log('Logout completed'); // Debug log
            }
        } catch (error) {
            console.error('Logout error:', error);
            // Force logout even if there's an error
            this.currentUser = null;
            localStorage.removeItem('bloghub_session');
            this.showAuthSection();
        }
    }

    // Blog Post Management
    handleNewPost() {
        try {
            const titleInput = document.getElementById('post-title');
            const contentInput = document.getElementById('post-content');
            const errorElement = document.getElementById('post-error');

            if (!titleInput || !contentInput || !errorElement) {
                console.error('New post form elements not found');
                return;
            }

            const title = titleInput.value.trim();
            const content = contentInput.value.trim();

            // Clear previous errors
            errorElement.classList.add('hidden');

            // Validation
            if (!title || !content) {
                this.showError(errorElement, 'Please fill in both title and content');
                return;
            }

            if (title.length > 100) {
                this.showError(errorElement, 'Title cannot exceed 100 characters');
                return;
            }

            if (content.length > 5000) {
                this.showError(errorElement, 'Content cannot exceed 5000 characters');
                return;
            }

            // Create new post
            const newPost = {
                id: this.generateId(),
                title: title,
                content: content,
                author: this.currentUser.username,
                datePosted: new Date().toISOString()
            };

            this.posts.unshift(newPost); // Add to beginning for newest first
            this.saveData();
            
            // Clear form and show success
            const newPostForm = document.getElementById('new-post-form');
            if (newPostForm) newPostForm.reset();
            this.updateCharCounter('title-counter', '', 100);
            this.updateCharCounter('content-counter', '', 5000);
            
            // Clear draft
            localStorage.removeItem('bloghub_draft');
            
            this.showDashboard();
            this.showSuccessMessage('Post published successfully!');
        } catch (error) {
            console.error('New post error:', error);
            const errorElement = document.getElementById('post-error');
            if (errorElement) {
                this.showError(errorElement, 'An error occurred while creating the post');
            }
        }
    }

    // View Management
    showAuthSection() {
        const authSection = document.getElementById('auth-section');
        const mainApp = document.getElementById('main-app');
        
        if (authSection) authSection.classList.remove('hidden');
        if (mainApp) mainApp.classList.add('hidden');
        this.currentView = 'auth';
    }

    showMainApp() {
        const authSection = document.getElementById('auth-section');
        const mainApp = document.getElementById('main-app');
        const currentUserElement = document.getElementById('current-user');
        
        if (authSection) authSection.classList.add('hidden');
        if (mainApp) mainApp.classList.remove('hidden');
        if (currentUserElement) currentUserElement.textContent = this.currentUser.username;
        
        this.showDashboard();
    }

    showLoginForm() {
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const loginError = document.getElementById('login-error');
        
        if (loginForm) loginForm.classList.remove('hidden');
        if (signupForm) signupForm.classList.add('hidden');
        if (loginError) loginError.classList.add('hidden');
    }

    showSignupForm() {
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const signupError = document.getElementById('signup-error');
        
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
        if (signupError) signupError.classList.add('hidden');
    }

    showDashboard() {
        const dashboardSection = document.getElementById('dashboard-section');
        const newPostSection = document.getElementById('new-post-section');
        const postViewSection = document.getElementById('post-view-section');
        
        if (dashboardSection) dashboardSection.classList.remove('hidden');
        if (newPostSection) newPostSection.classList.add('hidden');
        if (postViewSection) postViewSection.classList.add('hidden');
        
        this.renderBlogFeed();
        this.currentView = 'dashboard';
    }

    showNewPostForm() {
        const dashboardSection = document.getElementById('dashboard-section');
        const newPostSection = document.getElementById('new-post-section');
        const postViewSection = document.getElementById('post-view-section');
        const postError = document.getElementById('post-error');
        
        if (dashboardSection) dashboardSection.classList.add('hidden');
        if (newPostSection) newPostSection.classList.remove('hidden');
        if (postViewSection) postViewSection.classList.add('hidden');
        if (postError) postError.classList.add('hidden');
        
        // Load any saved draft
        this.loadDraft();
        
        this.currentView = 'new-post';
    }

    showPostView(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (!post) return;

        const dashboardSection = document.getElementById('dashboard-section');
        const newPostSection = document.getElementById('new-post-section');
        const postViewSection = document.getElementById('post-view-section');
        
        if (dashboardSection) dashboardSection.classList.add('hidden');
        if (newPostSection) newPostSection.classList.add('hidden');
        if (postViewSection) postViewSection.classList.remove('hidden');
        
        this.renderPostView(post);
        this.currentView = 'post-view';
    }

    // Draft functionality
    loadDraft() {
        const draft = localStorage.getItem('bloghub_draft');
        if (draft) {
            try {
                const { title, content } = JSON.parse(draft);
                if (title || content) {
                    if (confirm('You have a saved draft. Would you like to restore it?')) {
                        const titleInput = document.getElementById('post-title');
                        const contentInput = document.getElementById('post-content');
                        
                        if (titleInput) {
                            titleInput.value = title || '';
                            this.updateCharCounter('title-counter', title || '', 100);
                        }
                        if (contentInput) {
                            contentInput.value = content || '';
                            this.updateCharCounter('content-counter', content || '', 5000);
                        }
                    }
                }
            } catch (error) {
                console.error('Error loading draft:', error);
            }
        }
    }

    // Rendering Functions
    renderBlogFeed() {
        const feedElement = document.getElementById('blog-feed');
        const noPostsElement = document.getElementById('no-posts');
        const totalPostsElement = document.getElementById('total-posts');

        if (!feedElement) return;

        if (this.posts.length === 0) {
            feedElement.innerHTML = '';
            if (noPostsElement) noPostsElement.classList.remove('hidden');
            if (totalPostsElement) totalPostsElement.textContent = '0 posts';
            return;
        }

        if (noPostsElement) noPostsElement.classList.add('hidden');
        if (totalPostsElement) totalPostsElement.textContent = `${this.posts.length} post${this.posts.length !== 1 ? 's' : ''}`;

        // Sort posts by date (newest first)
        const sortedPosts = [...this.posts].sort((a, b) => 
            new Date(b.datePosted) - new Date(a.datePosted)
        );

        feedElement.innerHTML = sortedPosts.map(post => {
            const excerpt = this.truncateText(post.content, 150);
            const formattedDate = this.formatDate(post.datePosted);
            const wordCount = this.getWordCount(post.content);

            return `
                <article class="blog-post" onclick="app.showPostView('${post.id}')" tabindex="0" 
                         onkeypress="if(event.key==='Enter') app.showPostView('${post.id}')">
                    <h3 class="blog-post-title">${this.escapeHtml(post.title)}</h3>
                    <div class="blog-post-meta">
                        <span class="blog-post-author">by ${this.escapeHtml(post.author)}</span>
                        <span>•</span>
                        <span>${formattedDate}</span>
                        <span>•</span>
                        <span>${wordCount} words</span>
                    </div>
                    <p class="blog-post-excerpt">${this.escapeHtml(excerpt)}</p>
                    <div class="blog-post-actions">
                        <button class="btn btn--primary btn--sm read-more-btn">Read More</button>
                    </div>
                </article>
            `;
        }).join('');
    }

    renderPostView(post) {
        const contentElement = document.getElementById('post-content-view');
        if (!contentElement) return;

        const formattedDate = this.formatDate(post.datePosted);
        const wordCount = this.getWordCount(post.content);
        const readTime = Math.ceil(wordCount / 200); // Assuming 200 words per minute

        contentElement.innerHTML = `
            <h1 class="post-article-title">${this.escapeHtml(post.title)}</h1>
            <div class="post-article-meta">
                <span class="post-article-author">by ${this.escapeHtml(post.author)}</span>
                <span>•</span>
                <span>${formattedDate}</span>
                <span>•</span>
                <span>${wordCount} words</span>
                <span>•</span>
                <span>${readTime} min read</span>
            </div>
            <div class="post-article-content">
                ${this.formatContent(post.content)}
            </div>
        `;
    }

    showPreview() {
        const titleInput = document.getElementById('post-title');
        const contentInput = document.getElementById('post-content');

        if (!titleInput || !contentInput) return;

        const title = titleInput.value.trim();
        const content = contentInput.value.trim();

        if (!title || !content) {
            alert('Please fill in both title and content before previewing');
            return;
        }

        const previewElement = document.getElementById('preview-content');
        const previewModal = document.getElementById('preview-modal');

        if (!previewElement || !previewModal) return;

        const wordCount = this.getWordCount(content);
        const readTime = Math.ceil(wordCount / 200);

        previewElement.innerHTML = `
            <h1 class="post-article-title">${this.escapeHtml(title)}</h1>
            <div class="post-article-meta">
                <span class="post-article-author">by ${this.escapeHtml(this.currentUser.username)}</span>
                <span>•</span>
                <span>Just now</span>
                <span>•</span>
                <span>${wordCount} words</span>
                <span>•</span>
                <span>${readTime} min read</span>
            </div>
            <div class="post-article-content">
                ${this.formatContent(content)}
            </div>
        `;

        previewModal.classList.remove('hidden');
    }

    hidePreview() {
        const previewModal = document.getElementById('preview-modal');
        if (previewModal) {
            previewModal.classList.add('hidden');
        }
    }

    // Utility Functions
    updateCharCounter(counterId, text, maxLength) {
        const counterElement = document.getElementById(counterId);
        if (!counterElement) return;

        const currentLength = text.length;
        counterElement.textContent = `${currentLength}/${maxLength}`;
        
        if (currentLength > maxLength) {
            counterElement.classList.add('over-limit');
        } else {
            counterElement.classList.remove('over-limit');
        }
    }

    showError(element, message) {
        if (!element) return;
        element.textContent = message;
        element.classList.remove('hidden');
    }

    showSuccessMessage(message) {
        try {
            // Create temporary success message
            const successDiv = document.createElement('div');
            successDiv.className = 'success-message';
            successDiv.textContent = message;
            
            const container = document.querySelector('.container');
            if (container) {
                container.insertBefore(successDiv, container.firstChild);
                
                // Remove after 3 seconds
                setTimeout(() => {
                    if (successDiv.parentNode) {
                        successDiv.remove();
                    }
                }, 3000);
            }
        } catch (error) {
            console.error('Error showing success message:', error);
        }
    }

    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substr(0, maxLength) + '...';
    }

    formatDate(dateString) {
        try {
            const date = new Date(dateString);
            const now = new Date();
            const diffTime = Math.abs(now - date);
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 0) {
                const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
                if (diffHours === 0) {
                    const diffMinutes = Math.floor(diffTime / (1000 * 60));
                    return diffMinutes <= 1 ? 'Just now' : `${diffMinutes} minutes ago`;
                }
                return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
            } else if (diffDays === 1) {
                return 'Yesterday';
            } else if (diffDays < 7) {
                return `${diffDays} days ago`;
            } else {
                return date.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                });
            }
        } catch (error) {
            return 'Invalid date';
        }
    }

    getWordCount(text) {
        return text.trim().split(/\s+/).filter(word => word.length > 0).length;
    }

    formatContent(content) {
        // Simple content formatting - convert line breaks to paragraphs
        return content.split('\n').filter(line => line.trim().length > 0)
                     .map(line => `<p>${this.escapeHtml(line.trim())}</p>`).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Global functions for onclick handlers
window.showNewPostForm = function() {
    if (window.app) {
        window.app.showNewPostForm();
    }
};

// Initialize the application
window.app = new BlogHub();

// Auto-save draft functionality
let draftTimer;
document.addEventListener('input', (event) => {
    if (event.target.id === 'post-title' || event.target.id === 'post-content') {
        clearTimeout(draftTimer);
        draftTimer = setTimeout(() => {
            const titleInput = document.getElementById('post-title');
            const contentInput = document.getElementById('post-content');
            if (titleInput && contentInput) {
                const title = titleInput.value;
                const content = contentInput.value;
                if (title || content) {
                    localStorage.setItem('bloghub_draft', JSON.stringify({ title, content }));
                }
            }
        }, 1000);
    }
});

// Handle browser back/forward buttons
window.addEventListener('popstate', (event) => {
    if (window.app && window.app.currentUser) {
        window.app.showDashboard();
    } else if (window.app) {
        window.app.showAuthSection();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (event) => {
    if (!window.app) return;
    
    // Ctrl/Cmd + Enter to publish post when in new post form
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && window.app.currentView === 'new-post') {
        event.preventDefault();
        const newPostForm = document.getElementById('new-post-form');
        if (newPostForm) {
            newPostForm.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape key to close modal
    if (event.key === 'Escape') {
        const previewModal = document.getElementById('preview-modal');
        if (previewModal && !previewModal.classList.contains('hidden')) {
            window.app.hidePreview();
        }
    }
});
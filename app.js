// Blog data
const blogData = {
  posts: [
    {
      id: 1,
      title: "My Journey into Artificial Intelligence",
      date: "October 7, 2025",
      image: "images/ai-journey.jpg",
      content: "Artificial Intelligence has been a passion of mine for several years now. What started as curiosity about machine learning algorithms has grown into a deep fascination with how AI can solve real-world problems. In this post, I'll share my journey from learning basic Python to working with neural networks and deep learning frameworks like TensorFlow and PyTorch. The field of AI is rapidly evolving, and staying updated with the latest research papers and implementing new techniques has become a daily routine. From natural language processing to computer vision, each domain offers unique challenges and opportunities for innovation."
    },
    {
      id: 2,
      title: "Building Scalable Web Applications",
      date: "October 5, 2025",
      image: "images/web-dev.jpg",
      content: "Modern web development requires a solid understanding of both frontend and backend technologies. In my recent projects, I've been working with React, Node.js, and various database systems to create responsive and user-friendly applications. This post covers my experience with building a full-stack application from scratch, including database design, API development, and frontend optimization. I'll discuss the challenges I faced with state management, performance optimization, and deployment strategies. The importance of writing clean, maintainable code cannot be overstated, especially when working on projects that need to scale over time."
    },
    {
      id: 3,
      title: "The Future of Machine Learning",
      date: "October 3, 2025",
      image: "images/ml-future.jpg",
      content: "Machine learning is transforming industries at an unprecedented pace. From healthcare to finance, ML algorithms are being deployed to solve complex problems and automate decision-making processes. In this post, I explore the emerging trends in machine learning, including the rise of transformer architectures, federated learning, and edge AI. We'll also discuss the ethical implications of AI systems and the importance of building responsible AI solutions. As someone working in this field, I'm excited about the potential for ML to create positive impact while being mindful of the challenges we need to address as the technology continues to evolve."
    },
    {
      id: 4,
      title: "Learning Docker and Containerization",
      date: "October 1, 2025",
      image: "images/docker.jpg",
      content: "Containerization has revolutionized how we develop, test, and deploy applications. Docker has become an essential tool in modern software development workflows. In this post, I share my experience learning Docker from the basics of containers and images to more advanced topics like multi-stage builds and container orchestration. I'll walk through practical examples of containerizing different types of applications and discuss best practices for security and optimization. Understanding how containers work has significantly improved my development workflow and made deployment much more predictable and reliable."
    }
  ],
  about: {
    name: "Kaveri",
    title: "AI Enthusiast & Developer",
    description: "I'm passionate about artificial intelligence, machine learning, and web development. With a strong foundation in Python, JavaScript, and various ML frameworks, I enjoy building solutions that bridge the gap between cutting-edge AI research and practical applications.",
    interests: ["Artificial Intelligence", "Machine Learning", "Web Development", "Data Science", "Software Engineering"],
    github: "https://github.com/kaveri-dev",
    linkedin: "https://linkedin.com/in/kaveri-dev"
  }
};

// DOM elements
const pages = {
  home: document.getElementById('home-page'),
  about: document.getElementById('about-page'),
  post: document.getElementById('post-page')
};

const navLinks = document.querySelectorAll('.nav-link');
const blogGrid = document.getElementById('blog-grid');
const postContent = document.getElementById('post-content');
const typewriterElement = document.getElementById('typewriter-text');
const exploreBtn = document.getElementById('explore-btn');
const backToHomeBtn = document.getElementById('back-to-home');

// Current page state
let currentPage = 'home';
let currentPostId = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Check URL parameters for direct post access
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get('id');
  
  if (postId) {
    showPost(parseInt(postId));
  } else {
    showPage('home');
  }
  
  // Initialize navigation
  setupNavigation();
  
  // Initialize typewriter effect
  startTypewriter();
  
  // Load blog posts
  loadBlogPosts();
  
  // Setup event listeners
  setupEventListeners();
}

function setupNavigation() {
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = link.getAttribute('data-page');
      showPage(targetPage);
      updateNavActive(link);
    });
  });
}

function updateNavActive(activeLink) {
  navLinks.forEach(link => link.classList.remove('active'));
  activeLink.classList.add('active');
}

function showPage(pageName) {
  // Hide all pages
  Object.values(pages).forEach(page => {
    if (page) page.classList.remove('active');
  });
  
  // Show target page
  if (pages[pageName]) {
    pages[pageName].classList.add('active');
    currentPage = pageName;
    
    // Update URL without page reload
    const newUrl = pageName === 'home' ? 
      window.location.pathname : 
      `${window.location.pathname}?page=${pageName}`;
    
    history.pushState({ page: pageName }, '', newUrl);
  }
}

function startTypewriter() {
  const text = "Heyy! it's me Kaveri ";
  const speed = 80; // Slightly faster typing speed
  let i = 0;
  
  // Clear existing text and add typing class
  typewriterElement.textContent = '';
  typewriterElement.classList.add('typing');
  
  function typeChar() {
    if (i < text.length) {
      typewriterElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeChar, speed);
    } else {
      // Remove typing class after completion to stop blinking
      setTimeout(() => {
        typewriterElement.classList.remove('typing');
      }, 1000);
    }
  }
  
  // Start typing after a short delay
  setTimeout(typeChar, 800);
}

function loadBlogPosts() {
  blogGrid.innerHTML = '';
  
  blogData.posts.forEach((post, index) => {
    const postCard = createPostCard(post, index);
    blogGrid.appendChild(postCard);
  });
}

function createPostCard(post, index) {
  const card = document.createElement('div');
  card.className = 'blog-card';
  card.style.animationDelay = `${index * 0.1}s`;
  
  // Create excerpt (first 150 characters)
  const excerpt = post.content.substring(0, 150) + '...';
  
 card.innerHTML = `
    <div class="blog-card-image">
      <img src="${post.image}" alt="${post.title}" loading="lazy"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
      <div class="image-fallback" style="display: none;">
        <span>📝</span>
      </div>
    </div>
    <div class="blog-card-content">
      <div class="blog-card-date">${post.date}</div>
      <h3 class="blog-card-title">${post.title}</h3>
      <p class="blog-card-excerpt">${excerpt}</p>
      <button class="read-more-btn" data-post-id="${post.id}">
        Read More →
      </button>
    </div>
  `;

  
  // Add click listener to read more button
  const readMoreBtn = card.querySelector('.read-more-btn');
  readMoreBtn.addEventListener('click', () => {
    showPost(post.id);
  });
  
  return card;
}

function showPost(postId) {
  const post = blogData.posts.find(p => p.id === postId);
  
  if (!post) {
    console.error('Post not found:', postId);
    return;
  }
  
  currentPostId = postId;
  
  // Create post content
  postContent.innerHTML = `
    <article class="post-article">
      <header class="post-header">
        <h1 class="post-title">${post.title}</h1>
        <div class="post-date">${post.date}</div>
      </header>
      <div class="post-body">
        <p>${post.content}</p>
      </div>
    </article>
  `;
  
  // Show post page
  showPage('post');
  
  // Update URL
  const newUrl = `${window.location.pathname}?id=${postId}`;
  history.pushState({ page: 'post', postId: postId }, '', newUrl);
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupEventListeners() {
  // Explore button in hero section
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      const blogSection = document.querySelector('.blog-section');
      if (blogSection) {
        blogSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  // Back to home button
  if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', () => {
      showPage('home');
      updateNavActive(document.querySelector('[data-page="home"]'));
    });
  }
  
  // Handle browser back/forward buttons
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page) {
      if (e.state.page === 'post' && e.state.postId) {
        showPost(e.state.postId);
      } else {
        showPage(e.state.page);
      }
    } else {
      // Default to home if no state
      showPage('home');
    }
  });
  
  // Smooth scrolling for anchor links
  document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
      e.preventDefault();
      const target = document.querySelector(e.target.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
  
  // Add scroll effect to navbar
  let lastScrollTop = 0;
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      navbar.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Add intersection observer for blog cards animation
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe blog cards when they're loaded
  setTimeout(() => {
    document.querySelectorAll('.blog-card').forEach(card => {
      observer.observe(card);
    });
  }, 100);
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
  // Add loading animation
  document.body.classList.add('loaded');
  
  // Add smooth reveal animations for sections
  const sections = document.querySelectorAll('section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
      }
    });
  }, { threshold: 0.1 });
  
  sections.forEach(section => {
    sectionObserver.observe(section);
  });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
  // ESC key to go back to home from post page
  if (e.key === 'Escape' && currentPage === 'post') {
    showPage('home');
    updateNavActive(document.querySelector('[data-page="home"]'));
  }
  
  // Arrow keys for post navigation
  if (currentPage === 'post' && currentPostId) {
    if (e.key === 'ArrowLeft') {
      // Previous post
      const currentIndex = blogData.posts.findIndex(p => p.id === currentPostId);
      if (currentIndex > 0) {
        showPost(blogData.posts[currentIndex - 1].id);
      }
    } else if (e.key === 'ArrowRight') {
      // Next post
      const currentIndex = blogData.posts.findIndex(p => p.id === currentPostId);
      if (currentIndex < blogData.posts.length - 1) {
        showPost(blogData.posts[currentIndex + 1].id);
      }
    }
  }
});

// Performance optimization: Lazy load images when implemented
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Export functions for potential testing or external use
window.BlogApp = {
  showPage,
  showPost,
  blogData,
  currentPage: () => currentPage,
  currentPostId: () => currentPostId
};
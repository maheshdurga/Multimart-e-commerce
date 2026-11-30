/* ==========================================================================
   MultiMart — Shared Blog Data & Rendering Logic (Vanilla JavaScript)
   ========================================================================== */

(() => {
  'use strict';

  const BLOG_POSTS = [
    {
      id: 1,
      title: 'Top Fashion Trends to Watch This Season',
      category: 'Fashion',
      author: 'Meera Kapoor',
      date: 'November 18, 2026',
      readTime: '4 min read',
      image: 'assets/blog-fashion-trends.jpg',
      excerpt: 'From relaxed-fit cotton overshirts to breathable layered neutrals, discover the wardrobe staples defining effortless everyday style this season.',
      content: `
        <p>Seasonal style is shifting toward comfort-first tailoring—pieces that transition smoothly from morning errands to evening plans without feeling overdone. Instead of chasing fast micro-trends, shoppers are investing in versatile fabrics and timeless silhouettes.</p>
        <h2>1. Relaxed Layering with Natural Fabrics</h2>
        <p>Lightweight combed cotton overshirts and breathable linen-blend tops are leading the way. Neutral tones like olive stone, sand, and deep navy pair effortlessly with denim or tailored chinos.</p>
        <ul>
          <li>Choose mid-weight cotton twill for year-round layering.</li>
          <li>Stick to 3–4 core neutral colors so every piece mixes and matches.</li>
          <li>Look for pre-washed finishes that stay soft after repeated laundering.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Style Tip</strong>
          Pair a relaxed overshirt over a crisp crewneck tee and finish with clean white sneakers for an instant smart-casual outfit.
        </div>
        <h3>2. Tailored Comfort for Work &amp; Weekends</h3>
        <p>Stretch-cotton trousers and flowy midi dresses with functional pockets continue to dominate everyday wardrobes, proving you never have to trade comfort for polish.</p>
      `
    },
    {
      id: 2,
      title: 'How to Choose the Right Electronics for Your Home',
      category: 'Electronics',
      author: 'Arjun Verma',
      date: 'November 14, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80',
      excerpt: 'A practical checklist for picking wireless audio, smartwatches, and everyday tech gadgets that deliver lasting value without paying for unused features.',
      content: `
        <p>Buying home and personal electronics can feel overwhelming with endless spec sheets. Focusing on real-world battery life, build quality, and compatibility will save you both money and frustration.</p>
        <h2>Check Battery Life &amp; Charging Standards</h2>
        <p>Whether you are shopping for wireless noise-cancelling headphones or a portable Bluetooth speaker, look for USB-C fast charging and realistic playback ratings rather than peak lab numbers.</p>
        <ul>
          <li><strong>Headphones:</strong> Aim for 25+ hours with ANC enabled and replaceable ear cushions.</li>
          <li><strong>Smartwatches:</strong> Prioritize clear AMOLED readability outdoors and multi-day battery life.</li>
          <li><strong>Portable Speakers:</strong> An IPX7 water-resistance rating protects against spills and travel weather.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Smart Buyer Note</strong>
          Always check return window terms and warranty coverage before purchasing—MultiMart includes a 14-day easy return policy on electronics.
        </div>
        <h3>Match Features to Your Daily Routine</h3>
        <p>If you mostly take calls and listen to podcasts, comfort and microphone clarity matter far more than studio-grade bass tuning.</p>
      `
    },
    {
      id: 3,
      title: 'Smart Shopping Tips to Save Money Online',
      category: 'Shopping Tips',
      author: 'Neha Kulkarni',
      date: 'November 10, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80',
      excerpt: 'Learn how to combine wishlist tracking, free-shipping thresholds, and verified coupon codes to stretch your monthly shopping budget.',
      content: `
        <p>Smart online shopping is all about timing and organization. With a few simple habits, you can avoid impulse buys and consistently catch the best seasonal markdowns.</p>
        <h2>Use Your Wishlist as a Price Tracker</h2>
        <p>Instead of checking out immediately on every item that catches your eye, save products to your wishlist for 48 hours. This helps you spot real discounts and avoid duplicate purchases.</p>
        <ul>
          <li>Bundle everyday essentials to cross the free-shipping threshold ($49 on MultiMart).</li>
          <li>Check verified customer reviews and rating counts before buying.</li>
          <li>Apply valid seasonal coupon codes at checkout for extra savings.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Quick Savings Tip</strong>
          Try coupon codes like <strong>SAVE10</strong> or <strong>WELCOME5</strong> in your MultiMart cart summary to see instant order discounts.
        </div>
        <h3>Compare Total Cost, Not Just Sticker Price</h3>
        <p>Factor in delivery fees and return convenience—free returns and reliable delivery timelines often save more in the long run than a tiny upfront discount.</p>
      `
    },
    {
      id: 4,
      title: 'How to Decorate Your Home on a Budget',
      category: 'Home & Living',
      author: 'Kabir Sen',
      date: 'November 5, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
      excerpt: 'Refresh your living room or bedroom with warm ambient lighting, textured cotton throws, and clutter-free accents without a major renovation.',
      content: `
        <p>Transforming a room does not require replacing every piece of furniture. Small, intentional updates to lighting and textiles create the biggest visual impact for the lowest cost.</p>
        <h2>Upgrade Your Lighting First</h2>
        <p>Overhead lights often feel harsh in the evening. Adding a minimalist ceramic table lamp with a warm linen shade immediately softens the atmosphere of a bedroom or reading corner.</p>
        <ul>
          <li>Use warm-white bulbs (2700K–3000K) for cozy living spaces.</li>
          <li>Layer a waffle-weave cotton throw blanket over sofas or armchairs for instant texture.</li>
          <li>Keep surfaces uncluttered by grouping decor items in odd numbers.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Design Rule of Thumb</strong>
          Pick one accent texture—like matte ceramic or natural woven cotton—and repeat it across two or three corners of the room.
        </div>
        <h3>Focus on Functional Everyday Pieces</h3>
        <p>In the kitchen and dining area, durable non-stick cookware and neutral stoneware bowls double as practical tools and clean visual accents.</p>
      `
    },
    {
      id: 5,
      title: 'A Simple Guide to Choosing the Perfect Footwear',
      category: 'Footwear',
      author: 'Rohan Desai',
      date: 'October 29, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      excerpt: 'From breathable knit running sneakers to cushioned casual loafers, find out how to pick the right fit and sole support for all-day comfort.',
      content: `
        <p>The right pair of shoes supports your posture and keeps you comfortable through long commutes, workouts, and weekend walks. Fit and cushioning always come before looks.</p>
        <h2>Match the Shoe to Your Activity</h2>
        <p>For daily runs and high-step days, choose lightweight engineered-mesh sneakers with responsive foam midsoles. For office or smart-casual outings, suede loafers with flexible rubber outsoles strike the right balance.</p>
        <ul>
          <li>Measure your feet in the evening when they are slightly expanded.</li>
          <li>Leave about a thumb&rsquo;s width of space at the toe box for running shoes.</li>
          <li>Check the UK/US size guide before ordering to ensure an accurate fit.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Care Tip</strong>
          Air-dry damp sneakers away from direct sunlight and brush suede loafers gently with a soft dry brush to keep them looking new.
        </div>
        <h3>Rotate Between Two Pairs</h3>
        <p>Alternating between two pairs of everyday shoes extends midsole cushioning life and keeps linings fresh.</p>
      `
    },
    {
      id: 6,
      title: 'Everyday Beauty Essentials You Should Have',
      category: 'Beauty',
      author: 'Ananya Rao',
      date: 'October 22, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
      excerpt: 'Build a simple, effective 3-step skincare and beauty routine using Vitamin C serums, hydrating facial mists, and comfortable lip tints.',
      content: `
        <p>A great skincare and beauty routine does not need ten complicated steps. Consistency with a few gentle, multi-tasking essentials delivers healthier, brighter skin every day.</p>
        <h2>The Core 3-Step Routine</h2>
        <p>Start with hydration, protect your skin barrier, and add lightweight color that feels comfortable from morning to night.</p>
        <ul>
          <li><strong>Brightening Serum:</strong> A daily Vitamin C serum helps even skin tone and boost radiance.</li>
          <li><strong>Hydrating Mist:</strong> Keep a botanical rosewater facial mist at your desk for instant midday refreshment.</li>
          <li><strong>Comfort Lip Tint:</strong> Infused matte-velvet tints give buildable color without drying out lips.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Application Tip</strong>
          Apply serums onto slightly damp skin right after cleansing or misting to help lock in extra moisture.
        </div>
        <h3>Keep It Travel-Friendly</h3>
        <p>Compact, spill-proof bottles make it easy to stay consistent whether you are at home, at the gym, or traveling.</p>
      `
    },
    {
      id: 7,
      title: 'How to Build a Capsule Wardrobe with 6 Essentials',
      category: 'Fashion',
      author: 'Meera Kapoor',
      date: 'October 15, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
      excerpt: 'Simplify your mornings and save closet space by combining six versatile apparel and accessory staples that work for every occasion.',
      content: `
        <p>A capsule wardrobe removes decision fatigue while ensuring you always have something polished to wear. Focus on fit, fabric durability, and cohesive colors.</p>
        <h2>The 6 Core Pieces</h2>
        <ul>
          <li>A relaxed-fit cotton overshirt for effortless layering.</li>
          <li>Tailored slim-fit chinos in khaki or navy.</li>
          <li>A versatile midi dress for workdays and dinners.</li>
          <li>Clean everyday sneakers and one pair of smart loafers.</li>
          <li>A structured vegan-leather tote bag for laptops and essentials.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Wardrobe Rule</strong>
          Every new item you buy should pair with at least three pieces you already own.
        </div>
        <h3>Maintain Your Staples</h3>
        <p>Washing garments in cold water and air-drying preserves color and fabric shape for years.</p>
      `
    },
    {
      id: 8,
      title: 'Fresh Pantry Staples for Busy Weeknight Cooking',
      category: 'Grocery',
      author: 'Vikram Nair',
      date: 'October 8, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
      excerpt: 'Stock your kitchen with cold-pressed olive oil, raw wildflower honey, and whole-bean coffee to make everyday meals faster and healthier.',
      content: `
        <p>Keeping a well-curated pantry turns busy weeknights into quick, nourishing meals. Investing in a few high-quality staples elevates even the simplest recipes.</p>
        <h2>Three Staples Worth Upgrading</h2>
        <ul>
          <li><strong>Extra Virgin Olive Oil:</strong> Cold-pressed oil brings rich flavor to roasted vegetables and salads.</li>
          <li><strong>Raw Wildflower Honey:</strong> A natural sweetener for morning tea, yogurt bowls, and marinades.</li>
          <li><strong>Whole-Bean Arabica Coffee:</strong> Grinding fresh beans at home delivers cafe-quality aroma every morning.</li>
        </ul>
        <div class="article-tip-box">
          <strong>Storage Tip</strong>
          Store olive oil and coffee beans in cool, dark cabinets away from stove heat to preserve freshness.
        </div>
      `
    },
    {
      id: 9,
      title: 'Timeless Accessories That Elevate Any Outfit',
      category: 'Shopping Tips',
      author: 'Neha Kulkarni',
      date: 'October 1, 2026',
      readTime: '3 min read',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      excerpt: 'Discover how a classic steel watch, polarized sunglasses, and a structured everyday tote add instant polish to minimal outfits.',
      content: `
        <p>Accessories are the fastest way to personalize a simple outfit without buying an entirely new wardrobe. Choosing classic shapes ensures they stay relevant year after year.</p>
        <h2>Three Everyday Upgrades</h2>
        <ul>
          <li>A brushed stainless steel chronograph watch for clean wrist presence.</li>
          <li>UV400 polarized aviator sunglasses for eye protection and timeless style.</li>
          <li>A structured tote bag with dedicated laptop and organizer compartments.</li>
        </ul>
      `
    }
  ];

  const BLOG_FALLBACK_IMG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23eef2f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%238792a2' font-family='sans-serif' font-size='18'%3EMultiMart Blog%3C/text%3E%3C/svg%3E";

  function createBlogCardHTML(post) {
    const detailUrl = `blog-details.html?id=${encodeURIComponent(post.id)}`;
    return `
      <article class="blog-card">
        <a href="${detailUrl}" class="blog-card-media" aria-label="Read ${post.title}">
          <img src="${post.image}" alt="${post.title}" loading="lazy" onerror="this.src='${BLOG_FALLBACK_IMG}'" />
        </a>
        <div class="blog-card-body">
          <div class="blog-card-meta">
            <span class="blog-cat-badge">${post.category}</span>
            <span class="blog-date">${post.date}</span>
          </div>
          <h3 class="blog-card-title">
            <a href="${detailUrl}">${post.title}</a>
          </h3>
          <p class="blog-card-excerpt">${post.excerpt}</p>
          <a href="${detailUrl}" class="blog-read-more">Read More &rarr;</a>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     1. Homepage "From Our Blog" Section (3 cards)
     ------------------------------------------------------------------------ */
  function initHomeBlogSection() {
    const grid = document.getElementById('homeBlogsGrid');
    if (!grid) return;
    grid.innerHTML = BLOG_POSTS.slice(0, 3).map(createBlogCardHTML).join('');
  }

  /* ------------------------------------------------------------------------
     2. Main Blog Listing Page (blogs.html)
     ------------------------------------------------------------------------ */
  function initBlogsListingPage() {
    if (document.body.dataset.page !== 'blogs') return;

    const filtersEl = document.getElementById('blogsCategoryFilters');
    const searchInput = document.getElementById('blogsSearchInput');
    const grid = document.getElementById('blogsListingGrid');
    const emptyState = document.getElementById('blogsEmptyState');
    const resetBtn = document.getElementById('blogsResetBtn');
    const loadMoreWrap = document.getElementById('blogsLoadMoreWrap');
    const loadMoreBtn = document.getElementById('blogsLoadMoreBtn');
    const countText = document.getElementById('blogsCountText');

    const PAGE_SIZE = 6;
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category') || 'All';

    const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
    let activeCategory = categories.includes(initialCat) ? initialCat : 'All';
    let searchQuery = '';
    let visibleCount = PAGE_SIZE;

    if (filtersEl) {
      filtersEl.innerHTML = categories
        .map(
          (cat) => `
          <button
            type="button"
            class="blog-filter-pill ${activeCategory === cat ? 'active' : ''}"
            data-blog-cat="${cat}"
          >
            ${cat}
          </button>
        `
        )
        .join('');
    }

    function getFilteredBlogs() {
      const q = searchQuery.trim().toLowerCase();
      return BLOG_POSTS.filter((post) => {
        if (activeCategory !== 'All' && post.category !== activeCategory) return false;
        if (q) {
          const inTitle = post.title.toLowerCase().includes(q);
          const inExcerpt = post.excerpt.toLowerCase().includes(q);
          const inCat = post.category.toLowerCase().includes(q);
          if (!inTitle && !inExcerpt && !inCat) return false;
        }
        return true;
      });
    }

    function render() {
      const filtered = getFilteredBlogs();
      const shown = filtered.slice(0, visibleCount);

      if (countText) {
        countText.textContent = `Showing ${shown.length} of ${filtered.length} articles`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.hidden = false;
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        return;
      }

      if (emptyState) emptyState.hidden = true;
      grid.innerHTML = shown.map(createBlogCardHTML).join('');

      if (loadMoreWrap) {
        loadMoreWrap.hidden = shown.length >= filtered.length;
      }
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-blog-cat]');
        if (!btn) return;
        activeCategory = btn.dataset.blogCat;
        visibleCount = PAGE_SIZE;
        filtersEl.querySelectorAll('.blog-filter-pill').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        visibleCount = PAGE_SIZE;
        render();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        visibleCount += 3;
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'All';
        searchQuery = '';
        visibleCount = PAGE_SIZE;
        if (searchInput) searchInput.value = '';
        if (filtersEl) {
          filtersEl.querySelectorAll('.blog-filter-pill').forEach((b) => {
            b.classList.toggle('active', b.dataset.blogCat === 'All');
          });
        }
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     3. Single Blog Details Page (blog-details.html)
     ------------------------------------------------------------------------ */
  function initBlogDetailsPage() {
    if (document.body.dataset.page !== 'blog-details') return;

    const articleRoot = document.getElementById('blogArticleRoot');
    const sidebarRoot = document.getElementById('blogSidebar');
    const relatedGrid = document.getElementById('relatedBlogsGrid');
    const relatedSection = document.getElementById('relatedBlogsSection');
    const breadcrumbTitle = document.getElementById('breadcrumbBlogTitle');

    const params = new URLSearchParams(window.location.search);
    const rawId = params.get('id');
    const blogId = Number(rawId);
    const post = BLOG_POSTS.find((p) => p.id === blogId);

    if (!rawId || !post) {
      if (breadcrumbTitle) breadcrumbTitle.textContent = 'Article Not Found';
      if (sidebarRoot) sidebarRoot.style.display = 'none';
      if (relatedSection) relatedSection.hidden = true;
      if (articleRoot) {
        articleRoot.innerHTML = `
          <div class="blog-article-card empty-state">
            <h2>Article Not Found</h2>
            <p>The blog article you requested could not be found or may have been moved.</p>
            <a href="blogs.html" class="btn btn-primary">Browse All Blogs</a>
          </div>
        `;
      }
      return;
    }

    document.title = `${post.title} — MultiMart Blog`;
    if (breadcrumbTitle) breadcrumbTitle.textContent = post.title;

    if (articleRoot) {
      articleRoot.innerHTML = `
        <article class="blog-article-card">
          <header class="article-header">
            <span class="blog-cat-badge">${post.category}</span>
            <h1 class="article-title">${post.title}</h1>
            <div class="article-meta">
              <span>By <strong>${post.author}</strong></span>
              <span aria-hidden="true">&middot;</span>
              <span>${post.date}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${post.readTime}</span>
            </div>
          </header>

          <img
            src="${post.image}"
            alt="${post.title}"
            class="article-featured-img"
            onerror="this.src='${BLOG_FALLBACK_IMG}'"
          />

          <div class="article-content">
            ${post.content}
          </div>
        </article>
      `;
    }

    // Sidebar: Recent Posts, Popular Categories, Related Articles
    if (sidebarRoot) {
      const recentPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
      const categories = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
      const sidebarRelated = BLOG_POSTS.filter(
        (p) => p.id !== post.id && p.category === post.category
      ).slice(0, 2);

      sidebarRoot.innerHTML = `
        <div class="sidebar-widget">
          <h3>Recent Posts</h3>
          <div class="sidebar-post-list">
            ${recentPosts
              .map(
                (p) => `
              <a href="blog-details.html?id=${p.id}" class="sidebar-post-link">
                <img src="${p.image}" alt="${p.title}" onerror="this.src='${BLOG_FALLBACK_IMG}'" />
                <div>
                  <span class="sidebar-post-title">${p.title}</span>
                  <span class="sidebar-post-date">${p.date}</span>
                </div>
              </a>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="sidebar-widget">
          <h3>Popular Categories</h3>
          <div class="sidebar-cat-list">
            ${categories
              .map(
                (cat) => `
              <a href="blogs.html?category=${encodeURIComponent(cat)}" class="sidebar-cat-chip">${cat}</a>
            `
              )
              .join('')}
          </div>
        </div>

        ${
          sidebarRelated.length > 0
            ? `
          <div class="sidebar-widget">
            <h3>In ${post.category}</h3>
            <div class="sidebar-post-list">
              ${sidebarRelated
                .map(
                  (p) => `
                <a href="blog-details.html?id=${p.id}" class="sidebar-post-link">
                  <img src="${p.image}" alt="${p.title}" onerror="this.src='${BLOG_FALLBACK_IMG}'" />
                  <div>
                    <span class="sidebar-post-title">${p.title}</span>
                    <span class="sidebar-post-date">${p.date}</span>
                  </div>
                </a>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      `;
    }

    // Bottom Related Articles (3 cards, excluding current)
    if (relatedGrid) {
      const sameCategory = BLOG_POSTS.filter(
        (p) => p.id !== post.id && p.category === post.category
      );
      const others = BLOG_POSTS.filter(
        (p) => p.id !== post.id && p.category !== post.category
      );
      const related = [...sameCategory, ...others].slice(0, 3);
      relatedGrid.innerHTML = related.map(createBlogCardHTML).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHomeBlogSection();
    initBlogsListingPage();
    initBlogDetailsPage();
  });
})();

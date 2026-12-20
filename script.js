 const textElements = document.querySelectorAll(
      ".animated-name, .sub-heading"
  );
  const characters = "!@#$%^&*<>";
  const effectRadius = 70;
  // How long the effect runs
  // 1500 = 1.5 seconds
  const effectDuration = 1500;
  let letters = [];
  // Create individual letters
  textElements.forEach((textElement) => {
      const originalText = textElement.textContent;
      textElement.innerHTML = "";
      originalText.split("").forEach((letter) => {
          const span = document.createElement("span");
          span.className = "scramble-letter";
          // Preserve spaces
          span.textContent =
              letter === " " ? "\u00A0" : letter;
          span.dataset.original = letter;
          textElement.appendChild(span);
      });
  });
  // Track which text the mouse is currently over
  let activeElement = null;
  // Store running timers
  const timers = new Map();
  // Add hover event to each text
  textElements.forEach((textElement) => {
      // Mouse enters text
      textElement.addEventListener("mouseenter", () => {
          // If an animation is already running
          if (timers.has(textElement)) {
              return;
          }
          // Start the effect
          const startTime = Date.now();
          function scramble() {
              const elapsed =
                  Date.now() - startTime;
              // Stop after effect duration
              if (elapsed >= effectDuration) {
                  resetText(textElement);
                  timers.delete(textElement);
                  return;
              }
              // Get letters belonging to this text only
              const currentLetters =
                  textElement.querySelectorAll(
                      ".scramble-letter"
                  );
              // Get mouse position
              const mouseX =
                  window.mouseX || 0;
              const mouseY =
                  window.mouseY || 0;
              currentLetters.forEach((letter) => {
                  const rect =
                      letter.getBoundingClientRect();
                  const letterX =
                      rect.left +
                      rect.width / 2;
                  const letterY =
                      rect.top +
                      rect.height / 2;
                  const distance =
                      Math.sqrt(
                          Math.pow(
                              mouseX -
                              letterX,
                              2
                          )
                          +
                          Math.pow(
                              mouseY -
                              letterY,
                              2
                          )
                      );
                  // Only affect nearby letters
                  if (
                      distance <
                      effectRadius
                  ) {
                      if (
                          Math.random()
                          <
                          0.5
                      ) {
                          if (
                              letter.dataset.original
                              !== " "
                          ) {
                              letter.textContent =
                                  characters[
                                      Math.floor(
                                          Math.random()
                                          *
                                          characters.length
                                      )
                                  ];

                          }

                      }

                  }

              });

              // Continue animation
              const timer =
                  requestAnimationFrame(
                      scramble
                  );
              timers.set(
                  textElement,
                  timer
              );
          }
          scramble();
      });
      // Mouse leaves
      textElement.addEventListener(
          "mouseleave",
          () => {
              resetText(textElement);
          }
      );
  });
  // Reset text
  function resetText(textElement) {
      const currentLetters =
          textElement.querySelectorAll(
              ".scramble-letter"
          );
      currentLetters.forEach(
          (letter) => {
              letter.textContent =
                  letter.dataset.original === " "
                      ? "\u00A0"
                      : letter.dataset.original;
          }
      );
  }
  // Track mouse globally
  document.addEventListener(
      "mousemove",
      (event) => {
          window.mouseX =
              event.clientX;
          window.mouseY =
              event.clientY;
      }
  );
  const paragraph =
      document.querySelector(".scramble-paragraph");
  const paragraphCharacters =
      "<$%@(){}[]*>!#";
  const paragraphEffectRadius = 0;
  // const paragraphScrambleSpeed = 0.8;
  const paragraphEffectDuration = 1500;
  let paragraphLetters = [];
  let paragraphMouseX = 0;
  let paragraphMouseY = 0;
  let paragraphScrambling = false;
  // Create individual letters
  if (paragraph) {
      const originalText =
          paragraph.textContent;
      paragraph.innerHTML = "";
      originalText.split("").forEach((letter) => {
          const span =
              document.createElement("span");
          span.className =
              "paragraph-letter";
          // Keep normal spaces
          span.textContent =
              letter;
          span.dataset.original =
              letter;
          paragraph.appendChild(span);
          paragraphLetters.push(span);
      });
      // Track mouse
      document.addEventListener(
          "mousemove",
          (event) => {
              paragraphMouseX =
                  event.clientX;
              paragraphMouseY =
                  event.clientY;
          }
      );
// Mouse moves inside paragraph
paragraph.addEventListener(
    "mousemove",
    () => {
        // Reset previous effect immediately
        resetParagraph();
        // Cancel previous animation
        paragraphScrambling = false;
        // Start a new effect
        paragraphScrambling = true;
        const startTime = Date.now();
        function scrambleParagraph() {
            // Stop if a new mouse movement happened
            // and started a new effect
            if (!paragraphScrambling) {
                return;
            }
            const elapsed =
                Date.now() - startTime;
            // Stop after 1.5 seconds
            if (
                elapsed >=
                paragraphEffectDuration
            ) {
                resetParagraph();
                paragraphScrambling = false;
                return;
            }
            paragraphLetters.forEach(
                (letter) => {
                    // Don't scramble spaces
                    if (
                        letter.dataset.original === " "
                    ) {
                        return;
                    }
                    const rect =
                        letter.getBoundingClientRect();
                    const letterX =
                        rect.left +
                        rect.width / 2;
                    const letterY =
                        rect.top +
                        rect.height / 2;
                    const distance =
                        Math.sqrt(
                            Math.pow(
                                paragraphMouseX -
                                letterX,
                                2
                            )
                            +
                            Math.pow(
                                paragraphMouseY -
                                letterY,
                                2
                            )
                        );
                    if (
                        distance <
                        paragraphEffectRadius
                    ) {
                        const intensity =
                            1 -
                            (
                                distance /
                                paragraphEffectRadius
                            );
                        if (
                            Math.random() <
                            intensity
                        ) {
                            letter.textContent =
                                paragraphCharacters[
                                    Math.floor(
                                        Math.random() *
                                        paragraphCharacters.length
                                    )
                                ];

                        }

                    }

                }
            );
            setTimeout(() => {
                requestAnimationFrame(
                    scrambleParagraph
                );
            }, 50);
      }
        scrambleParagraph();
    }
);
      // Reset when mouse leaves
      paragraph.addEventListener(
          "mouseleave",
          () => {
              resetParagraph();
              paragraphScrambling =
                  false;
          }
      );
  }
  // Reset paragraph
  function resetParagraph() {
      paragraphLetters.forEach(
          (letter) => {
              letter.textContent =
                  letter.dataset.original;
          }
      );
  }


const learningUpdates = [

    {
    id: 1,
    date: "Dec 20, 2026 • 2:00 PM",
    category: "AI/ML",
    content: "Explored Dexter-1 today, a compact 0.8B Vision-Language-Action (VLA) model designed for computer interaction. Unlike traditional LLMs that primarily generate text, VLA models can interpret visual information and translate instructions into physical actions on a screen, such as clicking, scrolling and dragging. What I find interesting is the separation of responsibilities: a larger language model handles planning, while a smaller specialized model executes the visual actions. This could be an interesting direction for building more efficient AI agents.",
    codeSnippet: "action = model.predict(screen_frames, mouse_states)\ncursor.move(action.x, action.y)\ncursor.execute(action.gesture)",
    image: "",
    link: "https://github.com/Steelman-Labs/dexter",
    likes: 18
    },
  {
    id: 2,
    date: "Dec 15, 2026 • 11:15 AM",
    category: "AI/ML",
    content: "Explored OpenAI's new mcpfs project today and how the Model Context Protocol is making AI agents more capable of interacting with external tools and resources. What's interesting is the filesystem approach: MCP servers can be exposed as a read-only filesystem, allowing agents to discover resources, access skills, and invoke tools through familiar Unix commands. This is an interesting step toward making AI agent integrations more modular, accessible, and controlled.",
    codeSnippet: "target/release/mcpfs-fusefs mount https://developers.openai.com/mcp /tmp/openai-docs",
    image: "",
    link: "https://github.com/openai/mcpfs",
    likes: 14
  },
  {
    id: 3,
    date: "Dec 07, 2026 • 1:40 PM",
    category: "AI/ML",
    content: "Explored temporal attention layers in AnimateDiff today. Understanding how 3D UNets maintain frame-to-frame consistency across diffusion steps makes video generation much clearer.",
    codeSnippet: "motion_module = MotionTransformer3D(in_channels=320, num_attention_heads=8)",
    image: "",
    link: "https://github.com/mukut45/animatediff-study",
    likes: 14
  },
  {
    id: 4,
    date: "Dec 05, 2026 • 6:15 PM",
    category: "Data Engineering",
    content: "Built incremental models in DBT connected to Snowflake. Cutting down warehouse compute time by only transforming newly ingested rows instead of full table rebuilds.",
    codeSnippet: "{{ config(materialized='incremental', unique_key='order_id') }}",
    image: "",
    link: "",
    likes: 21
  },
  {
    id: 5,
    date: "Dec 03, 2026 • 9:00 PM",
    category: "Python",
    content: "Refactored my stock volatility script using vectorized Pandas rolling windows instead of loops—execution time dropped from 4.2s to 0.08s.",
    codeSnippet: "df['volatility'] = df['returns'].rolling(window=21).std() * np.sqrt(252)",
    image: "",
    link: "https://github.com/mukut45/Goldman-Sachs-stock-data-analysis",
    likes: 19
  }
];

const feedWall = document.getElementById("feed-wall");
const filterButtons = document.querySelectorAll(".filter-btn");

function buildPostCard(post) {
  const likedPosts = JSON.parse(localStorage.getItem("likedPosts") || "{}");
  const isLiked = likedPosts[post.id] || false;
  const displayLikes = isLiked ? post.likes + 1 : post.likes;

  return `
    <article class="feed-post">
      <div class="post-header">
        <img src="photo.jpeg" alt="Mukut May Dutta" class="post-avatar">
        <div class="post-meta">
          <h4>Mukut May Dutta</h4>
          <span>${post.date}</span>
        </div>
        <span class="post-tag">${post.category}</span>
      </div>

      <p class="post-body">${post.content}</p>

      ${post.codeSnippet ? `<pre class="post-code"><code>${post.codeSnippet}</code></pre>` : ""}
      ${post.image ? `<img src="${post.image}" alt="Learning update" class="post-image">` : ""}

      <div class="post-footer">
        <button class="like-btn ${isLiked ? "liked" : ""}" onclick="toggleLike(${post.id})">
          <i class="fas fa-thumbs-up"></i> <span>${displayLikes} Helpful</span>
        </button>
        ${post.link ? `<a href="${post.link}" target="_blank" class="post-link">View Code / Repo <i class="fas fa-external-link-alt"></i></a>` : ""}
      </div>
    </article>
  `;
}

function renderFeed(filter = "all") {
  if (!feedWall) return;

  const filteredPosts = filter === "all"
    ? learningUpdates
    : learningUpdates.filter(post => post.category === filter);

  const cardsHTML = filteredPosts.map(buildPostCard).join("");
  const isLooping = filteredPosts.length > 1;
  const trackContent = isLooping ? cardsHTML + cardsHTML : cardsHTML;
  const duration = Math.max(filteredPosts.length * 8, 12);

  feedWall.innerHTML = `
    <div class="feed-wheel-track ${isLooping ? "animate-wheel" : ""}" style="animation-duration: ${duration}s;">
      ${trackContent}
    </div>
  `;
}

window.toggleLike = function(postId) {
  const likedPosts = JSON.parse(localStorage.getItem("likedPosts") || "{}");
  likedPosts[postId] = !likedPosts[postId];
  localStorage.setItem("likedPosts", JSON.stringify(likedPosts));

  const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
  renderFeed(activeFilter);
};

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderFeed(btn.dataset.filter);
  });
});

renderFeed();
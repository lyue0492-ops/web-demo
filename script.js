(function () {
  var clickButton = document.getElementById("clickButton");
  var card = document.getElementById("card");
  var body = document.body;
  var messageOverlay = document.getElementById("messageOverlay");

  var clickCount = 0;
  var randomTexts = [
    "你点我干嘛？",
    "再点一下试试？",
    "有意思吗？",
    "别停啊！",
    "嗯，手速不错！",
    "我感觉你在召唤我！",
    "这，就是缘分吧？",
    "你今天真好看！",
    "点点点，谁怕谁！",
    "生活需要仪式感，点击就是！",
    "好运正在加载...",
    "你发现新大陆了！",
    "惊喜在路上！",
    "是不是很上头？",
    "别犹豫，继续点！",
    "你的手指有魔力！",
    "哇，是你！",
    "再来亿次！",
    "我好像爱上你了！",
    "恭喜你，又点了一次！"
  ];

  var backgroundColors = [
    "#f8f9fa", // Light gray
    "#e9ecef", // Lighter gray
    "#e0f7fa", // Light cyan
    "#ffe0b2", // Light orange
    "#dcedc8", // Light green
    "#fce4ec"  // Light pink
  ];

  function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showTemporaryText(text) {
    messageOverlay.textContent = text;
    messageOverlay.classList.add("show");

    setTimeout(function () {
      messageOverlay.classList.remove("show");
    }, 1000); // Text disappears after 1 second
  }

  function handleClick() {
    clickCount++;

    // 1. Button Animation
    clickButton.classList.remove("button-pop-animation");
    void clickButton.offsetWidth; // Trigger reflow
    clickButton.classList.add("button-pop-animation");

    // 2. Random Effects (Text, Background Color)
    var effectType = Math.random();

    if (effectType < 0.6) { // Mostly text
      showTemporaryText(getRandomElement(randomTexts));
    } else if (effectType < 0.9) { // Sometimes change background
      body.style.backgroundColor = getRandomElement(backgroundColors);
    }

    // 3. Click Count Responses
    if (clickCount % 5 === 0) {
      showTemporaryText("你已经点了 " + clickCount + " 次了！");
    } else if (clickCount === 1) {
      showTemporaryText("第一次点击，好奇心很重嘛！");
    } else if (clickCount === 10) {
      showTemporaryText("恭喜你解锁了十连击！");
    } else if (clickCount === 20) {
      showTemporaryText("二十次了，手指不酸吗？");
    } else if (clickCount === 50) {
      showTemporaryText("哇，五十次了，你真是个点击大师！");
    }

    // 4. Easter Egg (small probability)
    if (Math.random() < 0.05) { // 5% chance
      showTemporaryText("彩蛋！你发现了隐藏的惊喜！🎉");
      card.classList.add("card-easter-egg");
      setTimeout(function() {
        card.classList.remove("card-easter-egg");
      }, 2000);
    }
  }

  clickButton.addEventListener("click", handleClick);

  // Add Enter key support (still useful for accessibility)
  document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      clickButton.click();
    }
  });
})();

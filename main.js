let let_blac=document.querySelector(".let_blac")
let contener=document.querySelector(".contener")
let xxx=document.querySelector(".xxx")
let feed=document.querySelector(".feed")
let header=document.querySelector("header")
let left=document.querySelector("#left")
let textarea=document.querySelector("textarea")
let composer=document.querySelector(".composer")
let blacK=document.querySelector(".blacK")
let add=document.querySelector("#gggg")
let upotSecrch=document.querySelector(".upotSecrch")
let text=document.querySelector(".text")
let love=document.querySelector(".love")
let let_blacHeader=document.querySelector(".let_blacHeader")
let blacKHeader=document.querySelector(".blacKHeader")



// 🎨 ثيم فاتح
let_blac.addEventListener("click",function () {
  feed.style.color="#131"
  textarea.style.color="black"
  feed.style.backgroundColor="#999898ff"
  left.style.backgroundColor="#ffff"
  contener.style.backgroundColor="#d0c6c6ff"
  document.body.style.backgroundColor="#d0c6c6ff"
  upotSecrch.style.backgroundColor="#4a4b4aff"
  text.style.color="black"
})

// 🎨 ثيم فاتح (الهيدر)
let_blacHeader.addEventListener("click",function () {
  header.style.backgroundColor="#38373cff"
  feed.style.color="#131"
  textarea.style.color="black"
  feed.style.backgroundColor="#bdbabaff"
  contener.style.backgroundColor="#d0c6c6ff"
  document.body.style.backgroundColor="#d0c6c6ff"
  upotSecrch.style.backgroundColor="#4a4b4aff"
  text.style.color="black"
})

// 🎨 ثيم غامق
blacK.addEventListener("click",function () {
  textarea.style.color="#ffff"
  feed.style.backgroundColor="#111"
  left.style.backgroundColor="#111"
  contener.style.backgroundColor="black"
})

// 🎨 ثيم غامق (الهيدر)
blacKHeader.addEventListener("click",function () {
  textarea.style.color="#ffff"
  feed.style.backgroundColor="#111"
  left.style.backgroundColor="#111"
  contener.style.backgroundColor="black"
})

// ========== LOCAL STORAGE FUNCTIONS ==========

// جلب البوستات القديمة
function loadPosts() {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.forEach((post, index) => {
    renderPost(post, index);
  });
}

// حفظ بوست جديد
function savePost(postHTML) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push(postHTML);
  localStorage.setItem("posts", JSON.stringify(posts));
}

// حذف بوست
function deletePost(index) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(posts));
}

// تحميل البوستات عند فتح الصفحة
loadPosts();

// ========== إنشاء بوست جديد ==========

add.onclick = () => {
  if (textarea.value.trim() !== "") {
    let postHTML = `
      <div class="post">
        <img src="./تنزيل (2).jpg" class="avatar" alt="">
        <div class="content">
          <div class="meta"><strong>كريم</strong> · <span>@kareem</span> · <span>الآن</span></div>
          <p class="text">${textarea.value}</p>
          <div class="actions">
            <i class="fa-regular fa-comment"></i>
            <i class="fa-solid fa-retweet"></i>
            <i class="fa-regular fa-heart love"></i>
            <i class="fa-solid fa-share"></i>
          </div>
        </div>
      </div>
    `;

    savePost(postHTML);
    renderPost(postHTML, JSON.parse(localStorage.getItem("posts")).length - 1);

  } else {
    alert("اكتب الاستورس بتاعك الاول")
  }
  textarea.value = "";
}

// ========== ريندر البوست مع زر الحذف ==========

function renderPost(postHTML, index) {
  let wrapper = document.createElement("div");
  wrapper.classList.add("post-wrapper");
  wrapper.innerHTML = postHTML;

  // 🗑️ أيقونة الحذف
  let delIcon = document.createElement("i");
  delIcon.className = "fa-solid fa-trash delete-icon";
  delIcon.title = "Delete Post";

  // ضيف الأيقونة جنب الأكشن
  let actions = wrapper.querySelector(".actions");
  if (actions) {
    actions.appendChild(delIcon);
  }

  // حدث الحذف
  delIcon.onclick = function () {
    wrapper.remove();     // امسح من الموقع
    deletePost(index);    // امسح من localStorage
  };

  feed.appendChild(wrapper);
}

// ========== لايك على القلب ==========

feed.addEventListener("click", function (e) {
  if (e.target.classList.contains("love")) {
    e.target.classList.toggle("loves");
    let counter = e.target.querySelector(".like-count");
    if (!counter) {
      counter = document.createElement("span");
      counter.className = "like-count";
      counter.textContent = "0";
      e.target.appendChild(counter);
    }
    let current = parseInt(counter.textContent);
    if (e.target.classList.contains("loves")) {
      counter.textContent = current + 1;
    } else {
      counter.textContent = current - 1;
    }
  }
});

// ========== منيو الشير ==========

let shareIcon = document.querySelector(".fa-share");

let shareMenu = document.createElement("div");
shareMenu.className = "share-menu";
if (shareIcon) {
  shareIcon.parentElement.appendChild(shareMenu);
}

let links = [
  { href: "https://facebook.com/sharer/sharer.php?u=https://example.com", icon: "fa-brands fa-facebook" },
  { href: "https://twitter.com/intent/tweet?url=https://example.com", icon: "fa-brands fa-x-twitter" },
  { href: "https://wa.me/?text=https://example.com", icon: "fa-brands fa-whatsapp" },
  { href: "https://t.me/share/url?url=https://example.com", icon: "fa-brands fa-telegram" }
];

links.forEach(link => {
  let a = document.createElement("a");
  a.href = link.href;
  a.target = "_blank";
  let i = document.createElement("i");
  i.className = link.icon;
  a.appendChild(i);
  shareMenu.appendChild(a);
});

let style = document.createElement("style");
style.textContent = `
.share-menu {
  position: absolute;
  top: 120%;
  left: 50%;
  transform: translateX(-50%);
  display: none;
  background: #fff;
  padding: 8px 12px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}
.share-menu a {
  margin: 0 5px;
  font-size: 18px;
  color: #555;
}
.share-menu a:hover {
  color: #000;
}
.fa-share {
  cursor: pointer;
}
.delete-icon {
  color: red;
  margin-left: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.delete-icon:hover {
  transform: scale(1.2);
}
`;
document.head.appendChild(style);

// ========== الرسائل الثابتة (حذف أول اتنين) ==========

let arr=[
 ob1={ cont:`<div class="upotSecrch_up"><div class="upotSecrch_up_div1"><p>Lorem, ipsum dolor.</p><h5>Lorem, ipsum </h5><h6>2:34 teame</h6></div><i class="fa-regular fa-circle-stop"></i></div><hr></hr>` },
 ob2={ cont:`<div class="upotSecrch_up"><div class="upotSecrch_up_div1"><p>Lorem, ipsum dolor.</p><h5>Lorem, ipsum </h5><h6>2:34 teame</h6></div><i class="fa-regular fa-circle-stop"></i></div><hr></hr>` },
 ob3={ cont:`<div class="upotSecrch_up"><div class="upotSecrch_up_div1"><p>Lorem, ipsum dolor.</p><h5>Lorem, ipsum </h5><h6>2:34 teame</h6></div><i class="fa-regular fa-circle-stop"></i></div><hr></hr>` },
 ob4={ cont:`<div class="upotSecrch_up"><div class="upotSecrch_up_div1"><p>Lorem, ipsum dolor.</p><h5>Lorem, ipsum </h5><h6>2:34 teame</h6></div><i class="fa-regular fa-circle-stop"></i></div><hr></hr>` },
 ob5={ cont:`<div class="upotSecrch_up"><div class="upotSecrch_up_div1"><p>Lorem, ipsum dolor.</p><h5>Lorem, ipsum </h5><h6>2:34 teame</h6></div><i class="fa-regular fa-circle-stop"></i></div><hr></hr>` }
]

// امسح أول اتنين
arr = arr.slice(2);

for (let i = 0; i < arr.length; i++) {
  upotSecrch.innerHTML += arr[i].cont;
}

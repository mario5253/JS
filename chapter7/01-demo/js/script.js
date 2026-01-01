const loadingGray = document.querySelector('#loading');
const loadingGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', ()=> {
  loadingGray.animate(
    {
      opacity: [1,0],
      visibility: 'hidden',
    },
    {
      duration: 2000,
      delay: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  loadingGreen.animate(
    {
      transform: ['translate(0, 100vh)', 'translate(0, 0)',],
    },
    {
      duration: 2000,
      delay: 800,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  loadingText.animate(
    [
      {
        opacity: 1,
        offset: .8
      },
      {
        opacity: 0,
        offset: 1
      },
    ],
    {
      duration: 1000,
      easing: 'ease',
      fill: 'forwards',
    }
  );
});

const mainImage = document.querySelector('.gallery-image img');
const thumbImage = document.querySelectorAll('.gallery-thumbnails img');

// for(let i = 0; i < thumbImage.length; i++) {
//   thumbImage[i].addEventListener('mouseover', (event)=> {
//     mainImage.src = event.target.src;
//     mainImage.animate({opacity:[0,1]},500);
//   });
// }

thumbImage.forEach((item) => {
  item.addEventListener('mouseover', (event)=> {
    mainImage.src = event.target.src;
    mainImage.animate({opacity: [0, 1]},500);
  })
});


const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('#menu-panel');
const menuItems = document.querySelectorAll('.menu-list > li');
const menuOptions = {
  duration: 1400,
  easing: 'ease',
  fill: 'forwards',
};


menuOpen.addEventListener('click', ()=> {
  console.log("クリックしました。");
  menuPanel.animate(
    { transform: ['translateX(100vw)', 'translateX(0)'] },
    menuOptions
  );


  menuItems.forEach((menuItem, index)=> {
    menuItem.animate(
      {
        opacity: [0 , 1],
        transform: ['translateX(2rem)', 'translateX(0)'],
      },
      {
        duration: 2400,
        delay: 300 * index,
        easing: 'ease',
        fill: 'forwards',
      }
    );
  });
});

menuClose.addEventListener('click', ()=> {
  menuPanel.animate({transform: ['translateX(0)', 'translateX(100vw)']}, menuOptions);
  menuItems.forEach((menuItem)=> {
    menuItem.animate({opacity: [1,0]},menuOptions);
  });
});

// モーダル
const modalBtn = document.querySelector("#open");
const modalClose = document.querySelector("#close");
const modalContent = document.querySelector("#modal");
const mask = document.querySelector("#mask");

const showKeyFrames = {
  opacity: [0,1],
  visibility: 'visible',
};
const hideKeyFrames = {
  opacity: [1,0],
  visibility: 'hidden',
};
const options = {
  duration: 800,
  easing: 'ease',
  fill: 'forwards',
};

modalBtn.addEventListener("click", () => {
  modalContent.animate(showKeyFrames,options);
  mask.animate(showKeyFrames,options);
});
modalClose.addEventListener("click", ()=> {
  modalContent.animate(hideKeyFrames,options);
  mask.animate(hideKeyFrames,options);
});
mask.addEventListener("click",() => {
  modalContent.animate(hideKeyFrames,options);
  mask.animate(hideKeyFrames,options);
});


// 監視対象が現れたら実行する関数
const animatieFade = (entries, obs) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting) {
      // console.log(entry.target);
      entry.target.animate(
        {
          opacity: [0, 1],
          filter: ['blur(.2rem)', 'blur(0)'],
          tranlate: ['0 4rem', 0],
        },
        {
          duration: 2000,
          easing: 'ease',
          fill: 'forwards',
        }
      );
      obs.unobserve(entry.target);
    }
  });
};

// 監視設定
const FadeObserver = new IntersectionObserver(animatieFade);

// .fadeinを監視するように指示
const fadeElements = document.querySelectorAll(".fadein");
fadeElements.forEach((fadeElement) => {
  FadeObserver.observe(fadeElement);
});



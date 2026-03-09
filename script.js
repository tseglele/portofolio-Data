console.log("hello world");
// let n =  0
// const buttonTest = document.getElementById("helloBtn");
// const messageBtn = document.getElementById("message");
// const counter = document.getElementById("counter");


// const profileDiv = document.getElementById("profile");
// const displayProfileBtn = document.getElementById("displayProfileBtn")




// function add(num) {
//     n = n + num
//   counter.textContent = n
// }
// buttonTest.addEventListener("click",function () {

//   add(9)

//     messageBtn.textContent="you click me " + n;

// });


// displayProfileBtn.addEventListener("click", function () {

//     if (profileDiv.innerHTML =="") {
//          profileDiv.innerHTML= `<img src="images/profil.jpeg" alt="image">
//        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti commodi voluptatibus eius quidem inventore unde
//          ipsum cumque!
//          Non inventore eos minus impedit, culpa consectetur ex atque, eligendi corporis repellendus facere.</p>`
    
//     } else {
//         profileDiv.innerHTML= ``
//     }

    
//})
const changeProfileBtn = document.getElementById("changeProfileBtn");
const nameProfile = document.getElementById("nameProfile");
const descProfile = document.getElementById("descProfile");
const imgProfile = document.getElementById("imgProfile");
const profiles =[
  {
    name:"Tabitha Glele",
   description:" Data & IA",
    image:"images/profil.jpeg"

  },
  {
    name:"Karate girly ",
    description:"Do karate for a living",
    image:"images/karategirl.jpeg"
  },
  {
    name:"Art girl",
     description:"Do art for a living",
    image:"images/artgirl.jpeg"
  },
   {
    name:"Chill girl ",
    description:"chill for a living",
    image:"images/chillgirl.jpeg"
  }
]


let currentIndex = 0;


changeProfileBtn.addEventListener("click",function () {
currentIndex = currentIndex + 1;
if (currentIndex >= profiles.length) {
  currentIndex = 0
}
nameProfile.textContent = profiles[currentIndex].name;
descProfile.textContent = profiles[currentIndex].description;
imgProfile.src = profiles[currentIndex].image;
});



//Skilll actions 

const skillBadges = document.querySelectorAll(".bdg");
const selectedSkillText = document.getElementById("selectedSkillText");


skillBadges.forEach(function (badge) {

  badge.addEventListener("click", function () {

    const isSelected = badge.classList.contains("selected");

    skillBadges.forEach(function () {
      badge.classList.remove("selected");
    });

    if (isSelected) {
      selectedSkillText.textContent = "Selected Skill : none";
    } else {
      badge.classList.add("selected");
      selectedSkillText.textContent = "Selected Skill : " + badge.textContent;
    }

  });

});

//contact me 
const sendEmailBtn = document.getElementById("sendEmailBtn");
const subjectInput =  document.getElementById("subjectInputId");
const messageInput =  document.getElementById("messageInputId");

sendEmailBtn.addEventListener("click",function () {
  const subject =subjectInput.value;
  const message = messageInput.value;

  const myEmail ="myemail@example.com";
  const mailtolink="mailto:" + myEmail + "?subject="+subject+"&body"+message;
  
  
})
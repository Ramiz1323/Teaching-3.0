const reels = [
    {
        id: 1,
        username: "Alex",
        caption: "Something",
        video: "./assets/reel-1.mp4",
        likes: 1250
    },
    {
        id: 2,
        username: "Maya",
        caption: "Sunset views from the rooftop 🌅",
        video: "./assets/reel-2.mp4",
        likes: 3420
    },
    {
        id: 3,
        username: "Jordan",
        caption: "Quick morning coffee routine ☕",
        video: "./assets/reel-3.mp4",
        likes: 890
    },
    {
        id: 4,
        username: "Sophia",
        caption: "Exploring hidden trails this weekend",
        video: "./assets/reel-4.mp4",
        likes: 5120
    },
    {
        id: 5,
        username: "Liam",
        caption: "Late night coding session 💻",
        video: "./assets/reel-5.mp4",
        likes: 2140
    },
    {
        id: 6,
        username: "Chloe",
        caption: "Trying out a new pasta recipe 🍝",
        video: "./assets/reel-6.mp4",
        likes: 4310
    },
    {
        id: 7,
        username: "Ethan",
        caption: "City lights after the rain",
        video: "./assets/reel-7.mp4",
        likes: 1780
    },
    {
        id: 8,
        username: "Zoe",
        caption: "Behind the scenes of today's shoot 📸",
        video: "./assets/reel-8.mp4",
        likes: 6290
    }
];

const reelsContainer = document.getElementById("reelsContainer");

function renderReels(){
    reelsContainer.innerHTML = "";
    reels.forEach((reel)=>{
        const reelElement = document.createElement("section");
        reelElement.classList.add("reel");

        
    })
}
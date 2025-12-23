const createElement = (arr) => {
    const htmlElements = arr.map((el) => `<span class = "btn">${el}</span>`);
    return(htmlElements.join(" "));
};


const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(json => displayLessons(json.data));
};
loadLessons();


const displayLessons = (lessons) => {
    // 1.get the container & empty
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    // 2.get into every lessons
    for (lesson of lessons) {
        // 3.create element
        console.log(lesson);
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
                <button id = "lesson-btn-${lesson.level_no}"
                onclick="loadLevelWord(${lesson.level_no})" 
                class="lesson-btn btn btn-soft btn-primary">
                <i class="fa-solid fa-circle-question"></i>Lesson - ${lesson.level_no}
                </button>
        `
        // 4.append into container
        levelContainer.append(btnDiv);

    }
}

const removeActive = () => {
    const lessonButtons = document.querySelectorAll(".lesson-btn")
    // console.log(lessonButtos)
    lessonButtons.forEach((btn) => btn.classList.remove("active"));
}


const loadLevelWord = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url);
    fetch(url)
    .then(res => res.json())
    .then(json => {
        removeActive();
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        clickBtn.classList.add("active")
        displayLevelWord(json.data);
    })
}


const loadWordDetail = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    // console.log(url);
    fetch(url)
    .then(res => res.json())
    .then(json => {
        // console.log(json);
        displayWordDetail(json.data)
    })

} 


const displayWordDetail = (word) => {
    console.log(word);
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `
    <div class="">
              <h2 class="text-2xl font-bold">
                ${word.word}(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})
              </h2>
            </div>

            <div class="">
              <h2 class="font-bold">Meaning</h2>
              <p>${word.meaning}</p>
            </div>

            <div class="">
              <h2 class="font-bold">Example</h2>
              <p>
                ${word.sentence}
              </p>
            </div>

            <div class="">
              <h2 class="font-bold">Synonym</h2>
              <div>${createElement(word.synonyms)}</div>
            </div>

            <form method="dialog">
              <!-- if there is a button in form, it will close the modal -->
              <button class="btn">Close</button>
            </form>
    `
    document.getElementById("my_modal_5").showModal();
}


const displayLevelWord = (words) => {
    console.log(words);
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if (words.length == 0) {
        wordContainer.innerHTML = `
            <img src = "/assets/alert-error.png" class = "mx-auto col-span-full"></img>
            <div class="text-center col-span-full py-5 space-y-5">
            <P class="font-medium text-xl">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</P>
            <h2 class="text-4xl font-normal">নেক্সট Lesson এ যান</h2>
            </div>
        `;
        return;
    }
    for (word of words) {
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="bg-white text-center rounded-xl shadow-sm py-10 px-5 space-y-3">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning/Pronounciation</p>
            <div class="font-medium text-xl">${word.meaning ? word.meaning:"অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "উচ্চারণ পাওয়া যায়নি"}</div>
            <div class="flex justify-between">

                <button onclick="loadWordDetail(${word.id})" class="btn">
                <i class="fa-solid fa-circle-info"></i>
                </button>

                <button class="btn">
                <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
        </div>
        `;
        wordContainer.append(card);
    }
    manageSpinner(false);
}

const manageSpinner = (status) => {
    if(status == true) {
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    }
    else {
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

document.getElementById("btn-search").addEventListener("click", () => {
    removeActive();
    const input = document.getElementById("input-search");
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue);

    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res => res.json())
    .then(data => {

        const allWords = data.data;

        console.log(allWords);
        const filterWords = allWords.filter(word => 
            word.word.toLowerCase().includes(searchValue));
            displayLevelWord(filterWords);
            
    });
    
})











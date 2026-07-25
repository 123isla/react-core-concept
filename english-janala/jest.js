console.log("yes");

const loadlesson=()=>{
    const url=`https://openapi.programming-hero.com/api/levels/all`;
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
  displayleason(data.data);
    });
};
 const displayleason=(leasons)=>{
    const levelcontainer=document.getElementById("level-container");
    levelcontainer.innerHTML="";
    for(let leason of leasons){
       // console.log(leason);
        const btndiv=document.createElement("div");
        btndiv.innerHTML=`
        <button id="leason-btn-${leason.level_no}" onclick="loadlevelword(${leason.level_no})" class="btn btn-outline btn-primary leason-btn"><i class="fa-sharp fa-solid fa-circle-question"></i>
            Lesson-${leason.level_no}</button>
        `;
        levelcontainer.append(btndiv)
    };

 };
 loadlesson();
 const loadlevelword=(id)=>{
    const url=`https://openapi.programming-hero.com/api/level/${id}`;
    console.log(url);
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        removeactive();
        const clickbtn=document.getElementById(`leason-btn-${id}`);
        //console.log(onclick);
        clickbtn.classList.add("active");
        displaylevelword(data.data)
    });

 };

 const displaylevelword=(words)=>{
    const wordcontainer=document.getElementById("word-container");
    wordcontainer.innerHTML="";
     if(words.length==0){
        wordcontainer.innerHTML=`   <div class=" text-center bg-sky-100 col-span-full rounded py-10 space-y-5 font-bangla">
        <img class="mx-auto" src="english-janala-resources/assets/alert-error.png" alt="">
         <p class="text-xl font-bold ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
         <h2 class="text-2xl font-bold ">নেক্সট Lesson এ যান</h2>
      </div>`;
        return ;
     }
    words.forEach(word => {
       // console.log(word);
        const card=document.createElement("div");
           card.innerHTML=`
             <div class="bg-white rounded shadow-sm text-center py-20 px-10 space-y-4 "> 
         <h2 class="font-bold text-2xl">${word.word?word.word:"word not found"}</h2>
         <p class="font-semibold">Meaning /Pronounciation</p>
         <div class="text-2xl font-semibold font-banla">${word.meaning?word.meaning:"meaning not found"}/${word.pronunciation?word.pronunciation:"pronunciation not found"}</div>
         <div class="flex justify-between items-center py-10">
            <button onclick="loadworddetaild(${word.id})" class="btn bg-[#1A91FF] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i>
            </button>
            <button class="btn bg-[#1A91FF] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i>
            </button>
         </div>
      </div>
        `;
        wordcontainer.append(card)
    });
 };
 const removeactive=()=>{
      const lessonbtn=document.querySelectorAll(".leason-btn");
     lessonbtn.forEach(btn => {
        btn.classList.remove("active");
    });
 };
 const loadworddetaild=async(id)=>{
     const url=`https://openapi.programming-hero.com/api/word/${id}`;
     //console.log(url);
     const res=await fetch(url);
     const details=await res.json();
     displaywordfunction(details.data);
 };
 const displaywordfunction=(word)=>{
       //console.log(word);
       const detailsbox=document.getElementById("details-container");
    console.log(detailsbox);
       detailsbox.innerHTML=`
       <div>
        <h2 class="text-2xl font-bold">${word.word} ( <i class="fa-etch fa-solid fa-microphone"></i>:${word.pronunciation})</h2>
        </div>
       <div>
        <h2 class="font-bold">Meaning</h2>
        <p>${word.meaning}</p>
       </div>
       <div>
        <h2>Example</h2>
        <p>${word.sentence}</p>
       </div>
       <div>
        <h2 class="font-bold">Synonim</h2>
          <div class="">${createelements(word.synonyms)}</div>
       </div>
       `;
       document.getElementById("word_modal").showModal();
 }
 const createelements=(arr)=>{
   const htmlelements=arr.map(el=>`<span class="btn">${el}</span>`);
   return (htmlelements.join(" "));
}

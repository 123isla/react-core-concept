const createelements=(arr)=>{
   const htmlelements=arr.map(el=>`<span class="btn">${el}</span>`);
   return (htmlelements.join(" "));
}
const loadleason=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())

    .then(dat=>{
        displayleason(dat.data);

});
};
const displayleason=(leasons)=>{
 // get the container and empty
 const lavelcontainer=document.getElementById("lavel-container");
 lavelcontainer.innerHTML="";
 //2 get into every leason
 for(let leason of leasons){
    console.log(leason);
 // 3 create element
const btndiv=document.createElement("div");
btndiv.innerHTML=`
<button id="leason-btn-${leason.level_no}" onclick="loadLevelWord(${leason.level_no})" class="btn btn-outline btn-primary lesson-btn" >
<i class="fa-brands fa-leanpub"></i>Leason-${leason.level_no}
</button>`;

lavelcontainer.append(btndiv);
 }

 // 4 append into container
}
loadleason();
const removeactive=()=>
{
    const lessonbtn=document.querySelectorAll(".lesson-btn");
    lessonbtn.forEach((btn)=>btn.classList.remove('active'));
}
const loadLevelWord = (id) => {
    managespinner(true)
   // console.log(levelNo);
    const url=`https://openapi.programming-hero.com/api/level/${id}`;
    //console.log(url);
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        removeactive();
        const clickbtn=document.getElementById(`leason-btn-${id}`);
        //console.log(clickbtn);
        clickbtn.classList.add("active");
        displaylevelword(data.data)
});


};
const displaylevelword=(words)=>{
    const wordcontainer=document.getElementById("word-container");
    wordcontainer.innerHTML="";
    if(words.length==0){
         wordcontainer.innerHTML=`<div class="text-center bg-sky-100 col-span-full rounded py-10 space-y-6 font-bangla">
          <img class="mx-auto" src="english-janala-resources/assets/alert-error.png" alt="">
      <p class="text-xl font-medium bg-gray-200">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="font-bold text-3xl">নেক্সট Lesson এ যান</h2>
    </div>`;
        return ;
    }
   words.forEach(element => {
      console.log(element);
      const card=document.createElement("div");
      card.innerHTML=`
         <div class="bg-white rounded-xl shadow-sm text-center py-20 px-5 space-y-4">
      <h2>${element.word?element.word:"not found"}</h2>
      <p>Meaning /Pronounciation</p>
      <div>${element.meaning? element.meaning:"not found"}/${element.pronunciation?element.pronunciation:"pronunciation not found"}</div>
      <div class="flex justify-between items-center">
    <button onclick="loadworddetaild(${element.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
        <i class="fa-solid fa-circle-info"></i>
    </button>

    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
        <i class="fa-solid fa-volume-high"></i>
    </button>
</div>
     </div>
      `;
      wordcontainer.append(card);
   });
   managespinner(false);
   return ;
};
const loadworddetaild=async(id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`;

   // console.log(url);
   const res= await fetch(url);
   const details=await res.json();
   displayworddetaild(details.data);
}
const displayworddetaild=(word)=>{
    console.log(word);
    const detailsbox=document.getElementById("details-container");
    
// {word: 'Big', meaning: 'বড়', pronunciation: 'বিগ', level: 1, sentence: 'He has a big house.', …}id: 72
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
    document.getElementById("word_model").showModal();
}

const managespinner=(status)=>{
    if(status==true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    }
    else{
          document.getElementById("word-container").classList.remove("hidden"); 
          document.getElementById("spinner").classList.add("hidden");
    }
}

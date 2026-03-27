const apiUrl = "https://mp3quran.net/api/v3/reciters?language";

(async () => {
  let chooseReciter = document.querySelector("#choseReciter");
  let response = await fetch(apiUrl);
  let user = await response.json();

  chooseReciter.innerHTML = `<option  value=""> إختر قارئ </option>`;
  user.reciters.forEach((reciter) => {
    chooseReciter.innerHTML += `<option value="${reciter.id} ">${reciter.name} </option> `;
  });
  chooseReciter.addEventListener("change", (e) => getMoshaf(e.target.value));
})();

async function getMoshaf(reciter) {
  let chooseMoshaf = document.querySelector("#choseMoshaf");

  let response = await fetch(`${apiUrl}&reciter=${reciter}`);
  let user = await response.json();
  let moshafs = user.reciters[0].moshaf;

  chooseMoshaf.innerHTML = `<option  value="">إختر مصحف </option>`;
  moshafs.forEach((moshaf) => {
    chooseMoshaf.innerHTML += `<option  value="${moshaf.id}" user-server="${moshaf.server}"  user-surahList="${moshaf.surah_list}"> ${moshaf.name} </option>`;
  });

  chooseMoshaf.addEventListener("change", (e) => {
    let surahServer = moshafs[0].server;
    let surahList = moshafs[0].surah_list;
    let selectedMoshaf = chooseMoshaf.options[chooseMoshaf.selectedIndex];
    getSurah(surahServer, surahList);
  });
}

async function getSurah(surahServer, surahListh) {
  //https://mp3quran.net/api/v3/suwar

  let choseSurah = document.querySelector("#choseSurah");
  let response = await fetch(`https://mp3quran.net/api/v3/suwar`);
  let user = await response.json();
  let surahNames = user.suwar;
  surahListh = surahListh.split(",");
  choseSurah.innerHTML = `<option  value="">إختر سورة </option>`;

  surahListh.forEach((surah) => {
    let padSurah = surah.padStart(3, "0");
    surahNames.forEach((surahNames) => {
      if (surahNames.id == surah) {
        choseSurah.innerHTML += `<option  value="${surahServer}${padSurah}.mp3"> ${surahNames.name} </option>`;
      }
    });
  });
}

choseSurah.addEventListener("change", (e) => {
  let selectedSurah = choseSurah.options[choseSurah.selectedIndex];

  playSurah(selectedSurah.value);
});

function playSurah(surahMp3) {
  let audioPlayer = document.querySelector("#audioPlayer");
  audioPlayer.src = surahMp3;
  audioPlayer.play();
}

/*
const  students = [
  {
  name :" ali" ,
  age : 23 , 
  country : "maroc"

},
  {
  name :" othman" ,
  age : 237 , 
  country : "Egypt"

},
  {
  name :" Maroun" ,
  age : 40, 
  country : "Plistine"

}

]
const winers = students.filter( student => student.name.length > 4);
console.log(winers);*/

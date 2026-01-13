const lyrics = [
  
  //[Intro: Wyclef Jean (& Freddie Mercury)]
    { time: "0", singer: "freddie", text: "(Are you ready, hey, are you ready for this?)" },
    { time: "2", singer: "freddie", text: "(Are you hanging on the edge of your seat?)" },
    { time: "4", singer: "wyclef", text: "I need a break, huh" },
    { time: "5", singer: "freddie", text: "(Are you ready, hey, are you ready for this?)" },
    { time: "7", singer: "freddie", text: "(Are you hanging on the edge of your seat?)" },
    { time: "8", singer: "wyclef", text: "I need a break, huh" },
    { time: "9", singer: "freddie", text: "(Are you ready, hey, are you ready for this?)" },
    { time: "11", singer: "freddie", text: "(Are you hanging on the edge of your seat?)" },
    { time: "13", singer: "wyclef", text: "I need a break, huh" },
    { time: "14", singer: "freddie", text: "(Outta the doorway the bullets rip)" },
    { time: "16", singer: "freddie", text: "(Repeating to the sound of the beat, hey)" },
    
    //[Verse 1: Wyclef Jean (& Freddie Mercury)]
    { time: "17", singer: "wyclef", text: "Yo, a for the kids in the club that's ready to get bugged" },
    { time: "20", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "21", singer: "wyclef", text: "And for the thugs with the burners that wanna blast off" },
    { time: "25", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "27", singer: "wyclef", text: "And for the kids on the blocks, shootin' at the crooked cops—blaow!" },
    { time: "29", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "31", singer: "freddie", text: "(And another one gone)" },
    { time: "32", singer: "wyclef", text: "Wyclef" },
    { time: "33", singer: "wyclef", text: "Dirty Cash" },
    { time: "33", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "34", singer: "wyclef", text: "Young Free, Freddie where you at?" },
    
    //[Verse 2: Wyclef Jean (& Freddie Mercury)]
    { time: "35", singer: "freddie", text: "(Steve walks wearily down the street)" },
    { time: "38", singer: "freddie", text: "(With the brim pulled way down low)" },
    { time: "40", singer: "wyclef", text: "Some cat up in Brooklyn just got robbed with a Kangol" },
    { time: "45", singer: "freddie", text: "(Are you ready, hey, are you ready for this?)" },
    { time: "47", singer: "freddie", text: "(Are you hanging on the edge of your seat?)" },
    { time: "50", singer: "freddie", text: "(Out of the doorway, the bullets rip)" },
    { time: "52", singer: "freddie", text: "(Repeating to the sound of the beat, hey)" },
    { time: "54", singer: "wyclef", text: "My man got shot, and the block got hot" },
    { time: "56", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "57", singer: "wyclef", text: "Yo, hey I hear more shots, this is like Fort Knox, kid" },
    { time: "61", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "63", singer: "wyclef", text: "Yo, hold your breath" },
    { time: "63", singer: "freddie", text: "(And another one gone)" },
    { time: "64", singer: "wyclef", text: "Hold your breath" },
    { time: "65", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "66", singer: "wyclef", text: "Yo, check it" },
    
    //[Verse 3: Wyclef Jean (& Freddie Mercury)]
    { time: "67", singer: "wyclef", text: "If you're a soldier at ease" },
    { time: "68", singer: "wyclef", text: "My military style is known to murder Nazis" },
    { time: "70", singer: "wyclef", text: "Brooklyn to Germany (Oh yeah) come on" },
    { time: "72", singer: "wyclef", text: "My kamikaze will blow the U2" },
    { time: "74", singer: "wyclef", text: "They hire Idi Amin in Timbuktu" },
    { time: "76", singer: "wyclef", text: "Whether you Hindu, or do the Voodoo" },
    { time: "79", singer: "wyclef", text: "You can't foresee this unless I bring the previews, yeah, yeah" },
    { time: "82", singer: "wyclef", text: "Yo, it's the number one rappin' band (Come on)" },
    { time: "85", singer: "wyclef", text: "Yo, this review will be critically acclaimed" },
    { time: "88", singer: "wyclef", text: "Leave you in critical pain, clinically insane" },
    { time: "90", singer: "wyclef", text: "The name Wyclef Jean, with a yes, yes y'all" },
    { time: "93", singer: "wyclef", text: "Better have a vest y'all, I'll blast, and bless y'all (Oh yeah)" },
    { time: "95", singer: "wyclef", text: "F-y'all, the mark of the beast, the triple six" },
    { time: "97", singer: "wyclef", text: "Time running out, listen to the tick (Oh yeah)" },
    { time: "99", singer: "wyclef", text: "If you see what I saw, then you seen what I seen" },
    { time: "102", singer: "wyclef", text: "If you know what I know, you know what I mean (Oh yeah)" },
    { time: "105", singer: "wyclef", text: "Commanding officer of the Navy SEAL team" },
    { time: "107", singer: "wyclef", text: "Once I give the orders, you feel the infrared beam (Oh yeah) Blaow!" },
    { time: "109", singer: "wyclef", text: "For all you critics, sayin' \"another remake\"" },
    { time: "111", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "112", singer: "wyclef", text: "Yo, if you know the deal, this is the master reel, kid" },
    { time: "115", singer: "freddie", text: "(Another one bites the dust) (Oh yeah)" },
    { time: "118", singer: "freddie", text: "(And another one gone)" },
    { time: "118", singer: "wyclef", text: "Right" },
    { time: "120", singer: "freddie", text: "(Another one bites the dust, hey)" },
    { time: "122", singer: "wyclef", text: "Freddie Mercury, where you at yo?" },
    
    //[Verse 4: Wyclef Jean (& Freddie Mercury)]
    { time: "122", singer: "freddie", text: "(How do you think I'm gonna get along)" },
    { time: "124", singer: "freddie", text: "(Without you when you're gone) (Oh yeah)" },
    { time: "125", singer: "wyclef", text: "I need a break yo" },
    { time: "127", singer: "wyclef", text: "If you're ready for the first of the month" },
    { time: "129", singer: "wyclef", text: "For that welfare check, come on" },
    { time: "129", singer: "freddie", text: "(Kicked me out on my own)" },
    { time: "130", singer: "wyclef", text: "I need a break beat" },
    { time: "131", singer: "freddie", text: "(Are you happy, are you satisfied?)" },
    { time: "133", singer: "freddie", text: "(How long can you stand the heat?)" },
    { time: "135", singer: "wyclef", text: "I need a break beat" },
    { time: "136", singer: "freddie", text: "(Outta the doorway, the bullets rip)" },
    { time: "138", singer: "freddie", text: "(To the sound of the beat, look out)" },
    { time: "140", singer: "wyclef", text: "Yo, bulletproof vests, like the wild, wild west" },
    { time: "142", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "144", singer: "wyclef", text: "Yo, this is a stickup, now take off your Rolex" },
    { time: "148", singer: "wyclef", text: "Yo, dirty money, good money, yo it's all money-money" },
    { time: "153", singer: "wyclef", text: "Yo, Dirty Cash" },
    { time: "153", singer: "freddie", text: "(And another one gone)" },
    { time: "156", singer: "wyclef", text: "The adventures of Dirty Cash " },
    { time: "156", singer: "freddie", text: "(Another one bites the dust)" },
    
    //[Verse 5: Pras (& Freddie Mercury)]
    { time: "157", singer: "pras", text: "Yo, for the love for the cash, I'll blast you in my path" },
    { time: "160", singer: "pras", text: "Keep my eyes on the math, you cats don't know the half (Oh yeah)" },
    { time: "163", singer: "pras", text: "As far as I'm concerned, you cats can burn in flames" },
    { time: "165", singer: "pras", text: "This ain't no game, I'mma start callin' names (Oh yeah)" },
    { time: "167", singer: "pras", text: "So come get me, if you know the one-fifty" },
    { time: "170", singer: "pras", text: "A million refugees ready to bust with me (Oh yeah)" },
    { time: "172", singer: "pras", text: "Bloody, filthy, in this rap shhh—" },
    { time: "174", singer: "pras", text: "You gonna have to kill me, since you can't beat me (Oh yeah)" },
    { time: "176", singer: "pras", text: "Pras, Dirty, Cash, you're the greedy" },
    { time: "179", singer: "pras", text: "Believe me, you gotta let me fly like R. Kelly (Oh yeah)" },
    { time: "181", singer: "pras", text: "Bite another dust with my man Freddie Mercury" },
    { time: "183", singer: "pras", text: "What height nineties got ya cash, wannabe crazy (Oh yeah/Navy SEAL!)" },

    // [Verser 6: Free]
    { time: "185", singer: "free", text: "Practically, I tactically destroy" },
    { time: "188", singer: "free", text: "Deploy more decoys than a presidential convoy (Oh yeah)" },
    { time: "190", singer: "free", text: "My whole envoy stay camouflaged out" },
    { time: "192", singer: "free", text: "And when I walk the street, I take the refugee route (Oh yeah)" },
    { time: "195", singer: "free", text: "This one go out to all my thugs in the borough" },
    { time: "197", singer: "free", text: "Soldiers stay thorough, like Kilamanjaro (Oh yeah)" },
    { time: "198", singer: "free", text: "Split it with an arrow, my girl platoon roll" },
    { time: "200", singer: "free", text: "Outta control, the female Mandingos (Oh yeah)" },
    { time: "202", singer: "free", text: "Free, I evolve from the egg of a seminarian" },
    { time: "206", singer: "free", text: "Don't go down, 'cause I'm a vegetarian (Oh yeah)" },
    { time: "208", singer: "free", text: "And when I bust, it ain't \"in God we trust\"" },
    { time: "210", singer: "free", text: "And if you bring a gun, you better bring a black tusk (Oh yeah)" },

    //[Outro: Wyclef Jean, The Product G&B (& Freddie Mercury)]
    { time: "213", singer: "wyclef", text: "She looked into my eyes and said FBI" },
    { time: "215", singer: "freddie", text: "(Another one bites the dust) (Oh yeah)" },
    { time: "217", singer: "wyclef", text: "She said she loved me, she was a spy who lied" },
    { time: "219", singer: "freddie", text: "(Another one bites the dust) Right" },
    { time: "222", singer: "wyclef", text: "I could relate, could you relate?" },
    { time: "224", singer: "freddie", text: "(Another one bites the dust)" },
    { time: "227", singer: "wyclef", text: "Jerry \"Wonda\", The Product (Oh-oh) (Another one bites the dust)" },
    { time: "231", singer: "wyclef", text: "Yo, Canibus, John Forté (Don't you know we coming for you?)" },
    { time: "235", singer: "wyclef", text: " Yo, Dirty Cash, and baby Free" },
    { time: "240", singer: "freddie", text: "(And another one gone)" },
    { time: "240", singer: "wyclef", text: " Wyclef Jean Freddie Mercury, ha-ha" },
    { time: "242", singer: "freddie", text: "(Another one bites the dust, yeah)" },
    { time: "244", singer: "wyclef", text: "I'm out baby, Navy SEALs!" },
    { time: "246", singer: "freddie", text: "(Another one bites the dust)" },
];

  


  let currentLyricIndex = 0;
  const audio = document.getElementById("audio");
  const freddieElement = document.getElementById("lyric-freddie");
  const wyclefElement = document.getElementById("lyric-wyclef");
  const prasElement = document.getElementById("lyric-pras");
  const freeElement = document.getElementById("lyric-free");
  
  let lyricInterval;
  
  audio.addEventListener("play", () => {
    if (lyricInterval) clearInterval(lyricInterval);
    currentLyricIndex = 0;
    lyricInterval = setInterval(displayLyrics, 100);
  });
  
 audio.addEventListener("pause", () => clearInterval(lyricInterval));
 audio.addEventListener("ended", () => clearInterval(lyricInterval));
  
  
    function clearAllLyrics() {
    freddieElement.textContent = "";
    wyclefElement.textContent = "";
    prasElement.textContent = "";
    freeElement.textContent = "";
  }
  
  function displayLyrics() {
    const currentTime = audio.currentTime;
    if (currentLyricIndex < lyrics.length && currentTime >= lyrics[currentLyricIndex].time) {
      // Don't clear all lyrics; only update the current singer's display
      const currentLyric = lyrics[currentLyricIndex];
      if (currentLyric.singer === "freddie") {
        freddieElement.textContent = currentLyric.text;
      } else if (currentLyric.singer === "wyclef") {
        wyclefElement.textContent = currentLyric.text;
      } else if (currentLyric.singer === "pras") {
        prasElement.textContent = currentLyric.text;
      } else if (currentLyric.singer === "free") {
        freeElement.textContent = currentLyric.text;
      }
      currentLyricIndex++;
    }
}

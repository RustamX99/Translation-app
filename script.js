const select1 = document.getElementById("select");
const to = document.getElementById("to");
const btn = document.getElementById("translate-button");
const textarea = document.getElementById("textarea-field");
const translated = document.getElementById("translated-phrase");
const speak1 = document.getElementById("speak1");
const speak2 = document.getElementById("speak2");

async function select() {
    try {
        let res = await fetch("https://libretranslate.com/languages");
        if (!res.ok) throw new Error("Xatolik");
        let data = await res.json();
        console.log(data);
        

        for (const element of data) {
            let option1 = document.createElement("option");
            option1.value = element.code;
            option1.innerHTML = element.name;

            let option2 = document.createElement("option");
            option2.value = element.code;
            option2.innerHTML = element.name;

            select1.append(option1);
            to.append(option2);
        }

        
        btn.addEventListener("click", () => {
            console.log(select1.value);
            console.log(to.value);
            
            fetch(`https://api.mymemory.translated.net/get?q=${textarea.value}&langpair=${select1.value}|${to.value}`).then(res => res.json()).then(data => {
                console.log(data);
                translated.innerHTML = data.matches[0].translation;
            })
        })

        

    } catch (err) {
        console.error("Xatolik", err);
    }
}

select();


speak1.addEventListener('click' ,()=>{
    let speech = new SpeechSynthesisUtterance();
    speech.text = textarea.value;
    speechSynthesis.speak(speech)
})

speak2.addEventListener('click' ,()=>{
    let speech = new SpeechSynthesisUtterance();
    speech.text = translated.innerText;
    speechSynthesis.speak(speech)
})
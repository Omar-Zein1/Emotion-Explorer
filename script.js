let choice=document.querySelector("#Emotions")
let card=document.createElement("div");
let header=document.querySelector("#header");
let searchParent=document.querySelector(".ch");
choice.addEventListener("change",function(){
    let choosed=choice.value;
    card.classList.add("card");
    document.body.appendChild(card);
    switch(choosed){
        case "Sadness":
            card.innerHTML=`<h2>Sadness</h2>
                            <div class="content">
                            <div class="info">
                            <h3>What it is:</h3>
                            <p>Sadness is a natural emotional response to loss, disappointment, or feeling disconnected. It helps us process pain and reflect.</p>
                            <h3>How to cope or improve it:</h3>
                            <ul>
                                <li>Allow yourself to feel it without judging yourself.</li>
                                <li>Talk to someone you trust about what’s bothering you.</li>
                                <li>Do small comforting activities (music, walking, journaling).</li>
                                <li>Keep a simple routine to avoid isolation.</li>
                                <li>If it lasts too long, consider professional support.</li>
                            </ul>
                            </div>
                            <div class="imgs">
                                <img src="./Sad.jpg".
                            </div>
                            </div>
            `
            header.classList.add("search");
            document.querySelector("label").classList.add("search");
            searchParent.classList.add("search-parent");
        break;
        
        case "Anxiety":
            card.innerHTML=`<h2>Anxiety</h2>
                            <div class="content">
                            <div class="info">
                            <h3>What it is:</h3>
                            <p>Anxiety is a feeling of worry or fear about the future, often linked to uncertainty or lack of control.</p>
                            <h3>How to cope or improve it:</h3>
                            <ul>
                                <li>Practice deep breathing or grounding exercises.</li>
                                <li>Break big problems into small, manageable steps.</li>
                                <li>Limit overthinking by setting “worry time.”</li>
                                <li>Reduce caffeine and improve sleep.</li>
                                <li>Focus on what you can control, not everything at once.</li>
                            </ul>
                            </div>
                            <div class="imgs">
                                <img src="./Anxiety.jpg".
                            </div>
                            </div>
            `
            header.classList.add("search");
            document.querySelector("label").classList.add("search");
            searchParent.classList.add("search-parent");
        break;
        case "Anger":
            card.innerHTML=`<h2>Anger</h2>
                            <div class="content">
                            <div class="info">
                            <h3>What it is:</h3>
                            <p>Anger is a strong emotional response to feeling hurt, treated unfairly, or blocked from achieving something important.</p>
                            <h3>How to cope or improve it:</h3>
                            <ul>
                                <li>Pause before reacting; give yourself time to cool down.</li>
                                <li>Release anger physically (exercise, walking, stretching).</li>
                                <li>Express your feelings calmly instead of bottling them up.</li>
                                <li>Identify the real cause behind your anger.</li>
                                <li>Practice relaxation techniques like deep breathing.</li>
                            </ul>
                            </div>
                            <div class="imgs">
                                <img src="./Anger.avif".
                            </div>
                            </div>
            `
            header.classList.add("search");
            document.querySelector("label").classList.add("search");
            searchParent.classList.add("search-parent");
        break;
        case "Happiness":
            card.innerHTML=`<h2>Happiness</h2>
                            <div class="content">
                            <div class="info">
                            <h3>What it is:</h3>
                            <p>Happiness is a positive emotional state marked by joy, contentment, or inner peace.</p>
                            <h3>How to cope or improve it:</h3>
                            <ul>
                                <li>Practice gratitude daily (even small things).</li>
                                <li>Spend time with people who uplift you.</li>
                                <li>Celebrate small wins, not just big achievements.</li>
                                <li>Do activities that give you purpose or flow.</li>
                                <li>Take care of your body: sleep, movement, and food.</li>
                            </ul>
                            </div>
                            <div class="imgs">
                                <img src="./Happiness.jpg".
                            </div>
                            </div>
            `
            header.classList.add("search");
            document.querySelector("label").classList.add("search");
            searchParent.classList.add("search-parent");
        break;
        case "Calmness":
            card.innerHTML=`<h2>Calmness</h2>
                            <div class="content">
                            <div class="info">
                            <h3>What it is:</h3>
                            <p>Calmness is a state of emotional balance and inner peace, often linked to feeling safe and present.</p>
                            <h3>How to cope or improve it:</h3>
                            <ul>
                                <li>Practice mindfulness or meditation regularly.</li>
                                <li>Slow down your breathing when stressed.</li>
                                <li>Reduce noise and digital overload.</li>
                                <li>Spend time in nature or quiet spaces.</li>
                                <li>Accept things you cannot control.</li>
                            </ul>
                            </div>
                            <div class="imgs">
                                <img src="./Calmness.jpg".
                            </div>
                            </div>
            `
            header.classList.add("search");
            document.querySelector("label").classList.add("search");
            searchParent.classList.add("search-parent");

        break;
        case "Confidence":
            card.innerHTML=`<h2>Confidence</h2>
                            <div class="content">
                            <div class="info">
                            <h3>What it is:</h3>
                            <p>Confidence is believing in your abilities and trusting yourself, even when facing challenges.</p>
                            <h3>How to cope or improve it:</h3>
                            <ul>
                                <li>Focus on past achievements, even small ones.</li>
                                <li>Set realistic goals and track progress.</li>
                                <li>Improve skills through learning and practice.</li>
                                <li>Use positive self-talk instead of self-criticism.</li>
                                <li>Step outside your comfort zone gradually.</li>
                            </ul>
                            </div>
                            <div class="imgs">
                                <img src="./Confidence.jpg".
                            </div>
                            </div>
            `
            header.classList.add("search");
            document.querySelector("label").classList.add("search");
            searchParent.classList.add("search-parent");
        break;
        case "d":
            let d=document.querySelector(".card")
            d.remove();
            header.classList.remove("search");
            document.querySelector("label").classList.remove("search");
            searchParent.classList.remove("search-parent");
        break;
        default:
        break;
    }
})
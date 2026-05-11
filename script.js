submit.onclick = () => {
    let search = document.getElementById('search');
    let submit = document.getElementById('submit');
    let app = document.getElementById('app');
    let imgfound = document.getElementById('img-found');
    let none = document.getElementById('none');
    let head = document.getElementById('head');
    let h1 = document.getElementById('h1');
    /** -------_________*/
    let name = search.value;
    function getapi() {
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=4a2b694ab4292f72ea8fccd7f65df381&units=metric`;
        fetch(url)
            .then((data) => data.json())
            .then((result) => {
                if (result.cod == 200) {
                    console.log(result);
                    let day = new Date().getDay();
                    let month = new Date().getMonth();
                    let years = new Date().getFullYear();
                    //the end time
                    //start condition icon
                    let src = '';
                   let cludes = result.main.temp;
                   if(cludes>=0 && cludes<=25){src = '/weather/clear.svg'}
                   else if(cludes>=23 && cludes<=35){src = '/weather/clouds.svg'}
                   else if(cludes>= 35 && cludes<=45){src = '/weather/atmosphere.svg'}
                   else if(cludes>= 45 && cludes<=55){src = '/weather/drizzle.svg'}
                   else if(cludes>= 55 && cludes<=65){src = '/weather/drizzle.svg'}
                   else if(cludes>= 65 && cludes<=75){src = '/weather/rain.svg'}
                   else if(cludes>= 75 && cludes<=85){src = '/weather/thunderstorm.svg'}else{
                    src = '/weather/thunderstorm.svg'
                   }
                    let data = `
                     <div id="none">
                <div class="head" id="head">
                    <input type="search" id="search" placeholder="search..">
                    <button id="submit"><img src="/weather/search_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg" alt=""></button>
                </div>
                <!--part 2-->
                <div class="content">
                    <div class="cludes">
                    <img src=${src}  id="img-found">
                    <p class="p">cludes <span>${result.main.temp}°C</span></p>
                    </div>
                    <div>
                        <div class="location">
                            <p id="h1">${result.name}</p>
                            <img src="/weather/location_on_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg" alt="">

                        </div>
                        <div class="date"><p>${day} ${month} ${years}</p></div>
                    </div>
                </div>

                <div class="end">
                    <div class="img-end"><img src="/weather/water_drop_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg" alt=""><span>${result.main.humidity} humidity</span></div>

                    <div class="img-end"><img src="/weather/air_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg" alt=""><span>${result.wind.speed} k/m speed</span></div>
                </div>
            </div>
                    `;
                    search.value = '';
                    app.innerHTML = data;

                } else {
                    search.style.border = 'solid red 1px';
                    search.value = '';
                }
            });
    }
    getapi();
}


/*


*/
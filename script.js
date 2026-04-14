var input = document.querySelector("input");
var data = [
     { name: "Md ibrahim" , src: "https://media.istockphoto.com/id/694201586/photo/serious-sad-boy.jpg?s=612x612&w=0&k=20&c=f8X4Gny29tVwnzFpQS8E7c7fD-A-11FOzY_saFPSsKA="},
     { name: "Md daarain" , src:"https://images.unsplash.com/photo-1688572865439-be9cd43b6986?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGltZyUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D" },
     { name: "Md imran" , src: "https://media.istockphoto.com/id/2185077341/photo/portrait-of-satisfied-man-crossed-arms-beaming-smile-look-camera-isolated-on-pastel-violet.jpg?s=612x612&w=0&k=20&c=o0I15JDXDAJkhK39nAqcoXPLRNSgwE3YRytCaIrqW9g="},
     { name: "Md irfan" , src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hbnxlbnwwfHwwfHx8MA%3D%3D "},
]
  var pers = "";
data.forEach(function (elem){
     pers += `<div class="person">
                <div class="img">
                        <img src="${elem.src}"
                         alt="">
                    </div>
                    <h3>${elem.name}</h3>
                </div>`;
})
document.querySelector(".pepole").innerHTML =pers;
input.addEventListener("input" , function(e){
    var matching = data.filter(function (e){
        return e.name.startsWith(input.value)
    })
    var newusers = "";
    matching.forEach(function (elem){
                newusers += `<div class="person">
                <div class="img">
                        <img src="${elem.src}"
                         alt="">
                    </div>
                    <h3>${elem.name}</h3>
                </div>`;
    })
    document.querySelector(".pepole").innerHTML =newusers;

})

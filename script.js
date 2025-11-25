const links = document.querySelectorAll(".sidebar a");
const breadcrumb = document.querySelector(".breadcrumb");
const content = document.querySelector(".content");


links.forEach(link=>{
    link.addEventListener('click',()=>{

        const pageName = link.textContent.trim();
        breadcrumb.textContent = `Home / ${pageName}`;

        content.innerHTML=`<h2>${pageName}</h2>
        <p>Welcome to the ${pageName} page!</p>
   <p>You can change content based on this page.</p>`;
   
    });
});

const submitBtn = document.querySelector(".submit-btn");

submitBtn.addEventListener("click", function () {
    window.location.href = "Productlist.html";

});




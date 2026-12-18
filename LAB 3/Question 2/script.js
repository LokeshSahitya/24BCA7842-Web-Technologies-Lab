const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profileImg = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animatedBgs = document.querySelectorAll('.animated-bg');
const animatedBgTexts = document.querySelectorAll('.animated-bg-text');

// Load actual content after 2.5 seconds
setTimeout(getData, 2500);

function getData() {

    header.innerHTML =
        '<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800" alt="Laptop">';

    title.innerHTML = 'Laptop Review';

    excerpt.innerHTML =
        'Laptop is in a very perfect condition. It has all the necessary features.';

    profileImg.innerHTML =
        '<img src="https://i.guim.co.uk/img/media/f76e2c99e1d0683752be0bc8708f37a09cb4c124/0_205_3072_1843/master/3072.jpg?width=1200&quality=85&auto=format&fit=max&s=76cf40bec019f46ed89492c8fdad0193" alt="Author">';

    name.innerHTML = 'Lokesh Sahitya';

    date.innerHTML = 'Oct 08, 2026';

    // Remove loading animation
    animatedBgs.forEach((bg) =>
        bg.classList.remove('animated-bg')
    );

    animatedBgTexts.forEach((bg) =>
        bg.classList.remove('animated-bg-text')
    );
}
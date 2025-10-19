 document.addEventListener('DOMContentLoaded', () => {
    const sloganMarquee = document.querySelector('.slogan-marquee');
    let marqueeItems = document.querySelectorAll('.marquee-item');
    
  
    marqueeItems.forEach(item => {
        const clone = item.cloneNode(true);
        sloganMarquee.appendChild(clone);
    });


    let position = 0;
    const speed = 1.2; 

    function animateMarquee() {
        position -= speed;
        
   
        if (position <= -marqueeItems[0].offsetWidth) {
            const firstItem = marqueeItems[0];
            sloganMarquee.appendChild(firstItem);
            position += firstItem.offsetWidth;
            
         
            marqueeItems = document.querySelectorAll('.marquee-item');
        }
        
       
        sloganMarquee.style.transform = `translateX(${position}px)`;

        requestAnimationFrame(animateMarquee);
    }
    
    animateMarquee();
});
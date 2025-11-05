function handleMouseEnter() { 
    this.classList.add('s-card--hovered')
    document.body.id = `${this.id}-hovered`
}

function handleMouseLeave() {
    this.classList.remove('s-card--hovered')
    document.body.id = ''
}




function addEventListenersToCards() {
    const cardElements  = document.getElementsByClassName('s-card');
    
    for (let i = 0; i < cardElements.length; i++) {
        const cardElement = cardElements[i];
        cardElement.addEventListener('mouseenter', handleMouseEnter);
        cardElement.addEventListener('mouseleave', handleMouseLeave);
    }



}

document.addEventListener("DOMContentLoaded", addEventListenersToCards, false)
function theday(qen) {
    let today;
    switch (qen) {
        case 1:
            today = "monday";
            break;
        case 2:
            today = "tuesday"; break;
        case 3:
            today = "wedn"; break;
        case 4:
            today = "thur"; break;
        case 5:
            today = "fri"; break;
        case 6:
            today = "sat"; break;
        default:
            today = "invalid input"
    }
    
            
}
console.log(today)
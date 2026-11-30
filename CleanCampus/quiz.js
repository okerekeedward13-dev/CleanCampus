function getmonthName (month) {
    const month = [
        "January" 
        "February"
        "March"
        "April"
        "May"
        "June"
        "July"
        "August"
        "september"
        "October"
        "November"
        "December"
    ];
    if (month >= 1 && month <= 12 && Number.isInteger(month)) {
        return months[month - 1]
    } else {
        return "Invalid Month"
    }
}
module.exports = getmonthName;
flatpickr("#datePicker", {

    mode: "range",

    minDate: "today",

    dateFormat: "d M Y",

    showMonths: 2,

    onChange: function(selectedDates, dateStr) {

        console.log("Selected dates:", selectedDates);

        console.log("Date range:", dateStr);

    }

});
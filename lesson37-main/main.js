$('#sort').sortable();

// $(function(){
//     $('#accordion').accordion()
// });

$(function(){
    $('#accordion').accordion({
        collapsible:true
    });
});

$(function(){
    $('#tabs').tabs({
        collapsible:true
    });
});

$(function(){
    $('#size').resizable();
});

$(function(){
    $('#drag').draggable();
    $('#drop').droppable({
        drop:function(){
            $(this).html("Dropped");
            $(this).css("background-color","red");
        }
    });
});

$(function(){
    $('#datepicker').datepicker();
})
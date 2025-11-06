$(document).ready(function() {
    $('#linha').click(function() {
        $('form').slideDown();
    })

    $('form').on('submit', function(e) {
        e.preventDefault();
        const nameTarefa = $('#nomeTarefa').val();
        const novaTarefa = $('<tr></tr>');
        $('<td></td>').text(nameTarefa).appendTo(novaTarefa);
        $('table tbody').append(novaTarefa);
        $('#nomeTarefa').val('');
    })

$('table tbody').on('click', 'tr', function() {
    $(this).toggleClass('feito');
})

    $('#cancelar').click(function() {
        $('form').slideUp();
    })
})
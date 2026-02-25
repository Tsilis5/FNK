jQuery(document).ready(function($) {
    // Έλεγχος για νέες παραγγελίες κάθε 10 δευτερόλεπτα
    function checkNewOrders() {
        $.ajax({
            url: audioNotifier.ajax_url,
            type: 'POST',
            data: {
                action: 'check_new_orders',
                nonce: audioNotifier.nonce
            },
            success: function(response) {
                if (response.success && response.data.new_order) {
                    // Παίξε τον ήχο
                    var audio = new Audio(audioNotifier.sound_url);
                    audio.play().catch(function(error) {
                        console.log('Δεν μπόρεσε να παίξει ο ήχος:', error);
                    });

                    // Desktop notification (αν είναι ενεργοποιημένο)
                    if ("Notification" in window && Notification.permission === "granted") {
                        new Notification("Νέα Παραγγελία!", {
                            body: "Έχετε μια νέα παραγγελία #" + response.data.order_id,
                            icon: audioNotifier.sound_url.replace('sound.mp3', 'icon.png')
                        });
                    }

                    // Ανανέωση της σελίδας μετά από 2 δευτερόλεπτα για να δείξει τη νέα παραγγελία
                    setTimeout(function() {
                        location.reload();
                    }, 2000);
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', status, error);
            }
        });
    }

    // Ζήτα άδεια για notifications
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }

    // Έλεγχος κάθε 10 δευτερόλεπτα
    setInterval(checkNewOrders, 10000);

    // Πρώτος έλεγχος αμέσως
    checkNewOrders();
});

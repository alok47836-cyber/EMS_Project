
$(document).ready(function () {

    // 1. ADD NEW TICKET
    $(document).on("click", "#addTicket", function () {
        var row = `<tr class="ticket-row edit-mode">
                    <td><input type="text" class="form-control id-input" placeholder="ID" /></td>
                    <td><input type="text" class="form-control no-input" placeholder="Ticket No" /></td>
                    <td><input type="number" class="form-control price-input" placeholder="Price" min="0" step="0.01" /></td>
                    <td>
                        <button type="button" class="btn btn-sm btn-success save-ticket">Save</button>
                        <button type="button" class="btn btn-sm btn-danger delete-ticket">Delete</button>
                    </td>
                </tr>`;
        $("#ticketTable tbody").append(row);
    });

    // 2. INLINE SAVE TICKET
    $(document).on("click", ".save-ticket", function () {
        var tr = $(this).closest("tr");
        
        var id = tr.find(".id-input").val().trim();
        var ticketNo = tr.find(".no-input").val().trim();
        var price = tr.find(".price-input").val().trim();

        // Validation
        if (id === "" || ticketNo === "" || price === "") {
            alert("Please fill out all 3 fields before saving the ticket.");
            return;
        }

        // Change to Read-Only Mode
        var viewHtml = `
            <td class="id-val">${id}</td>
            <td class="no-val">${ticketNo}</td>
            <td class="price-val">${price}</td>
            <td>
                <button type="button" class="btn btn-sm btn-primary edit-ticket">Edit</button>
                <button type="button" class="btn btn-sm btn-danger delete-ticket">Delete</button>
            </td>
        `;
        
        tr.html(viewHtml);
        tr.removeClass("edit-mode").addClass("view-mode");
    });

    // 3. INLINE EDIT TICKET
    $(document).on("click", ".edit-ticket", function () {
        var tr = $(this).closest("tr");
        
        var id = tr.find(".id-val").text();
        var ticketNo = tr.find(".no-val").text();
        var price = tr.find(".price-val").text();

        // Change back to Edit Mode
        var editHtml = `
            <td><input type="text" class="form-control id-input" value="${id}" /></td>
            <td><input type="text" class="form-control no-input" value="${ticketNo}" /></td>
            <td><input type="number" class="form-control price-input" value="${price}" min="0" step="0.01" /></td>
            <td>
                <button type="button" class="btn btn-sm btn-success save-ticket">Save</button>
                <button type="button" class="btn btn-sm btn-danger delete-ticket">Delete</button>
            </td>
        `;
        
        tr.html(editHtml);
        tr.removeClass("view-mode").addClass("edit-mode");
    });

    // 4. INLINE DELETE TICKET
    $(document).on("click", ".delete-ticket", function () {
        $(this).closest("tr").remove();
    });

    // 5. SAVE ENTIRE EVENT
    $("#saveEvent").click(function () {

        var eventName = $("#EventName").val().trim();
        var description = $("#Description").val().trim();
        var startDate = $("#StartDate").val();
        var endDate = $("#EndDate").val();
        var organizer = $("#Organizer").val().trim();

        // Event Validation
        if (eventName === "" || startDate === "" || endDate === "") {
            alert("Please fill out the required Event fields.");
            return;
        }

        // Warn if any tickets are still in edit mode unsaved
        if ($("#ticketTable tbody tr.edit-mode").length > 0) {
            alert("Please Save or Delete all inline tickets before submitting the Event.");
            return;
        }

        var tickets = [];

        // Collect Saved Tickets
        $("#ticketTable tbody tr.view-mode").each(function () {
            var ticketNo = $(this).find(".no-val").text();
            var price = $(this).find(".price-val").text();
            
            tickets.push({
                TicketNo: ticketNo,
                Price: parseFloat(price)
            });
        });

        if (tickets.length === 0) {
            alert("Please add and save at least one Ticket.");
            return;
        }

        var data = {
            EventName: eventName,
            Description: description,
            StartDate: startDate,
            EndDate: endDate,
            Organizer: organizer,
            Tickets: tickets
        };

        // Submit via AJAX
        $.ajax({
            url: '/Event/Save',
            type: 'POST',
            data: JSON.stringify(data),
            contentType: 'application/json',
            success: function (response) {
                if (response === true || response.success === true) {
                    alert("Event Saved Successfully");
                    window.location.href = '/';
                } else {
                    alert("Error while saving! Details: " + (response.message || ""));
                }
            },
            error: function() {
                alert("Server Error occurred while saving.");
            }
        });
    });
});
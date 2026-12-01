//your code here
  const prices = document.querySelectorAll('[data-ns-test="prices"]');
   let totalPrice = 0;
   for(let i=0;i<prices.length;i++){
    totalPrice += Number(prices[i].textContent.trim());
   }
   let newTr = document.createElement("tr");

   let newTd = document.createElement("td");
   newTd.textContent = totalPrice;
   newTr.appendChild(newTd);
   let groceryTableBody = document.querySelector("#grocery-table-body");
   newTd.setAttribute("data-ns-test","grandTotal");
   groceryTableBody.appendChild(newTr);
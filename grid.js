window.onload = function() {
    let tbl = document.querySelector('.grid');

    let controls = `
    <div id="controls">
        Page <input type="number" value="1" min="1" id="currentPage">
        of <span id="totalPage">1</span> Pages
        <button class="btn btn-outline-success btn-sm" id="btnFirst">First</button>
        <button class="btn btn-outline-success btn-sm" id="btnPrev"> << </button>
        <button class="btn btn-outline-success btn-sm" id="btnNext"> >> </button>
        <button class="btn btn-outline-success btn-sm" id="btnLast">Last</button>
    </div>`;

    let searchBox = '';
    if(tbl.classList.contains('searcher')){
        searchBox = `
        <div class="col-sm-4">
            <div class="input-group mb-2">
                <input type="text" class="form-control" placeholder="keyword..." id="inputSearch">
                <button class="btn btn-primary" type="button">
                    <i class="fas fa-search"></i>
                </button>
            </div>
        </div>`;
    }

    let row = `
    <div class="row">
        <div class="col-sm">
            Show:
            <select id="rowPerPage">
                <option value="2">2</option>
                <option value="5">5</option>
                <option value="all">All</option>
            </select>
        </div>
        ${searchBox}
    </div>`;

    tbl.insertAdjacentHTML('beforeBegin', row);
    tbl.insertAdjacentHTML('afterEnd', controls);

    // ================= DATA SOURCE =================
    let data = document.querySelectorAll('table.grid > tbody > tr');
    let searchRows = [...data];

    // ================= HTML ELEMENT =================
    let tbody = document.querySelector('table.grid > tbody');
    let inputcurrentPage = document.querySelector('#currentPage');
    let optionRowPerPage = document.querySelector('#rowPerPage');
    let inputSearch = document.querySelector('#inputSearch');
    let elTotalPage = document.querySelector('#totalPage');

    let btnFirst = document.querySelector('#btnFirst');
    let btnLast = document.querySelector('#btnLast');
    let btnNext = document.querySelector('#btnNext');
    let btnPrev = document.querySelector('#btnPrev');

    // ================= STATE =================
    let currentPage = 1;
    let totalPage = 1;
    let rowPerPage = 2;

    // ================= RENDER =================
    renderData(searchRows);

    function renderData(data){
        let allRows = Array.from(data);
        let perPage = rowPerPage === 'all' ? allRows.length : Number(rowPerPage);

        let start = (currentPage - 1) * perPage;
        let end = start + perPage;
        let newRows = allRows.slice(start, end);

        tbody.innerHTML = '';
        newRows.forEach((row, i) => {
            row.cells[0].textContent = start + i + 1;
            tbody.appendChild(row);
        });

        totalPage = rowPerPage === 'all' ? 1 : Math.ceil(allRows.length / perPage);
        totalPage = totalPage || 1;

        elTotalPage.textContent = totalPage;
        inputcurrentPage.value = currentPage;
        inputcurrentPage.max = totalPage;

        btnPrev.disabled = currentPage === 1;
        btnFirst.disabled = currentPage === 1;
        btnNext.disabled = currentPage === totalPage;
        btnLast.disabled = currentPage === totalPage;
    }

    // ================= PAGINATION =================
    btnNext.addEventListener('click', ()=>{ if(currentPage<totalPage){ currentPage++; renderData(searchRows); }});
    btnPrev.addEventListener('click', ()=>{ if(currentPage>1){ currentPage--; renderData(searchRows); }});
    btnFirst.addEventListener('click', ()=>{ currentPage=1; renderData(searchRows); });
    btnLast.addEventListener('click', ()=>{ currentPage=totalPage; renderData(searchRows); });

    inputcurrentPage.addEventListener('change', ()=>{
        let val = Number(inputcurrentPage.value);
        if(val>=1 && val<=totalPage){
            currentPage = val;
            renderData(searchRows);
        }
    });

    optionRowPerPage.addEventListener('change', (event)=>{
        rowPerPage = event.target.value;
        currentPage=1;
        renderData(searchRows);
    });

    // ================= SEARCH =================
    if(inputSearch){
        inputSearch.addEventListener('keyup', function(){
            let keyword = this.value.toLowerCase();
            let ths = document.querySelectorAll('table.searcher thead th');
            let indexes = [];
            ths.forEach((th,i)=>{ if(th.classList.contains('searchtable')) indexes.push(i); });
            searchRows = [...data].filter(row=>{
                return indexes.some(i => row.cells[i].textContent.toLowerCase().includes(keyword));
            });
            currentPage=1;
            renderData(searchRows);
        });
    }
};

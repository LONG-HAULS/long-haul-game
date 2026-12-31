// LONG HAUL lobby data — original trucks, preview servers (not live multiplayer).
window.LH={
servers:[
{id:'tx-01',name:'Texas Convoy — Dallas to Houston',mode:'Convoy',players:18,max:32,ping:42,route:'I-45',region:'Texas'},
{id:'tx-02',name:'Lone Star Freeroam',mode:'Freeroam',players:9,max:24,ping:55,route:'I-35',region:'Texas'},
{id:'us-01',name:'Interstate Jobs — Chicago Run',mode:'Jobs',players:22,max:32,ping:68,route:'I-55',region:'Midwest'},
{id:'us-02',name:'West Coast Haulers',mode:'Convoy',players:14,max:32,ping:81,route:'I-5',region:'West'},
{id:'us-03',name:'Gulf Coast Tankers',mode:'Jobs',players:6,max:20,ping:49,route:'I-10',region:'Gulf'}],
roles:[
{id:'owner',icon:'👑',name:'Owner-Operator',desc:'Your truck, your rules, your money.'},
{id:'company',icon:'🏢',name:'Company Driver',desc:'Steady jobs, company truck.'},
{id:'convoy',icon:'🚛',name:'Convoy Leader',desc:'Lead the pack down the interstate.'},
{id:'heavy',icon:'🏗️',name:'Heavy Haul Specialist',desc:'Oversize loads, big pay.'}],
vehicles:[
{id:'lh-day',icon:'🚛',name:'LH Day Runner',cab:'Day Cab',trailer:'Dry Van',hp:455,desc:'Light, quick city and regional work.'},
{id:'lh-sleeper',icon:'🚚',name:'LH Long Sleeper',cab:'Sleeper',trailer:'Refrigerated',hp:505,desc:'Cross-country comfort, cold cargo.'},
{id:'lh-flat',icon:'🛻',name:'LH Flatbed Pro',cab:'Sleeper',trailer:'Flatbed',hp:525,desc:'Steel, lumber and machinery.'},
{id:'lh-tank',icon:'⛽',name:'LH Tanker',cab:'Day Cab',trailer:'Tanker',hp:475,desc:'Fuel and liquid bulk.'},
{id:'lh-stock',icon:'🐄',name:'LH Livestock',cab:'Sleeper',trailer:'Livestock',hp:495,desc:'Cattle hauling, Texas style.'},
{id:'lh-heavy',icon:'🏗️',name:'LH Heavy Haul',cab:'Sleeper',trailer:'Heavy Equipment',hp:605,desc:'Excavators and oversize loads.'}]
};
if(typeof module!=='undefined')module.exports=window.LH;

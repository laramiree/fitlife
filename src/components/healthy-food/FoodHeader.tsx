          type FoodHeaderprops={
            title:string;
            description:string;
            search:string;
            onSearchChange:(text:string)=>void;
            selectedfilter:string;
            onfilterchange:(filter:string)=>void
         }
        function FoodHeader({title,description,search,onSearchChange,onfilterchange,selectedfilter}:FoodHeaderprops){
          function colorthebutton(filter:string){
            if(selectedfilter === filter){
            return "rounded-full px-4 py-2 text-sm bg-green-500 text-slate-950";}
        else {return "rounded-full px-4 py-2 text-sm bg-slate-700 text-white"  ;
          }}
          return(<header className="bg-slate-950 px-6 py-16 text-center text-white">
             <h1 className="text-4xl font-bold text-white">{title} <span className="block text-green-500">Nutrient-Dense Food</span></h1>
                <p>{description}</p><br></br>
                <input id="food-search" type="search" placeholder="Search vibrant foods,key nutrients,or benefits" className="w-full max-w-2xl rounded-full bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500" value={search} onChange={function(event){onSearchChange(event.target.value)}} ></input>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
  <button type="button"  className={colorthebutton("All foods")} onClick={function(){ onfilterchange("All foods")}}>
  All foods 
  </button>
  <button type="button"   className={colorthebutton("Plant-Based")} onClick={function(){ onfilterchange("Plant-Based")} }>
    Plant-Based</button>
  <button type="button" className={colorthebutton("High-Protein")}onClick={function(){ onfilterchange("High-Protein")}} >
    High-Protein
  </button>
  <button type="button" className={colorthebutton("Low Glycemic")}  onClick={function(){onfilterchange("Low Glycemic")}}>
    Low Glycemic
  </button>
  <button
    type="button"
    className={colorthebutton("Omega-3 & Fats")}
    onClick={function(){onfilterchange("Omega-3 & Fats")}} >
    Omega-3 & Fats
  </button>
</div></header>       
)} 
export default FoodHeader
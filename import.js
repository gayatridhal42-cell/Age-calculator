//Import and export are ES6+ module feature that let you share code between javascript files.

//Import: It get imported from other modules
//Export:It get exported from other module.
//Two types:
    //1.Deafault import/export
    //2.named import/export

//Default:
    //1.One value per one file.
    //2.any name you can give while importing
    //3.No {} needed.
    //4.Ex: export default greet;
    //5.ex:import any from "./filename.js";
    
//named:
    //1.mulltiple value per one file
    //2.Exact name while importing
    //3.needed {}
    //4.ex: export {greet,hello};
    //5.ex: import {greet,hello} from "./filename.js";


     export default function ageCalculator(b_year){
    // return 2026-b_year;
    return new Date().getFullYear() - b_year;
    }
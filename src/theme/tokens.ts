
export type ThemeName ='ligth' |  'dark';


export const palettes ={
    ligth : {
        surface:'',
        line:'', 
        focus:'',
        warning:'',
        danger:'',
       link:'',
      } ,
      dark :
      {
        surface:'',
        line:'', 
        focus:'',
        warning:'',
        danger:'',
       link:'',
      } 

}


export type Colors = { [ K in keyof typeof palettes.ligth ]  :  string } ;

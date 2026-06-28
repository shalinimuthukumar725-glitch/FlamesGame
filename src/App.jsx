
import { useState } from "react";

import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";


function App() {

  const [user, setUser] = useState("");
  const [partner, setPartner] = useState("");
  const [result, setResult] = useState("");


  const calculation = () => {

    const result1 = user.toLowerCase().replace(/\s/g, "").split("");
    const result2 = partner.toLowerCase().replace(/\s/g, "").split("");


    result1.forEach((a, i) => {

      const index = result2.indexOf(a);

      if(index !== -1){
        result2.splice(index,1);
        result1[i]="";
      }

    });


    let count =
    result1.filter((x)=>x!=="").length + result2.length;


    let flames=["F","L","A","M","E","S"];


    while(flames.length > 1){

      let index=(count % flames.length)-1;


      if(index >= 0){

        flames=[
          ...flames.slice(index+1),
          ...flames.slice(0,index)
        ];

      }
      else{
        flames.pop();
      }

    }


    const final={
      F:"Friends 💙",
      L:"Love ❤️",
      A:"Affection 💕",
      M:"Marriage 💍",
      E:"Enemy 😡",
      S:"Siblings 🤝"
    };


    setResult(final[flames[0]]);

  }



return (
<Box
sx={{
  minHeight:"100vh",position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"
}}>



<Box
component="video"
autoPlay
loop
muted
playsInline
src="/video.mp4"
sx={{

position:"absolute",top:0,left:0,width:"100%",height:"100%",objectFit:"cover",

fontFamily:"Poppins"

}}

/>


<Card

sx={{

width:{xs:"90%",sm:450},

borderRadius:"25px",

padding:2,

background:"rgba(255,255,255,0.12)",

backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.3)",

boxShadow:"0 20px 50px rgba(255,0,100,.4)",
// "&:hover":{background:"violet"},
color:"violet"

}}

>


<CardContent>


<Box

sx={{

display:"flex",

justifyContent:"center",

mb:2

}}

>

 {/* <Avatar

sx={{

width:90,

height:90,

background:"#6817ff"

}}

>  */}

{/* <FavoriteIcon sx={{fontSize:50}}/> */}

{/* </Avatar> */}


</Box>



<Typography

variant="h3"

textAlign="center"

sx={{

fontSize:{xs:22,sm:30},

fontWeight:700,textAlign:{md:"center"},

fontFamily:"cursive",

mb:3

}}

>

FLAMES Game 

</Typography>


<TextField

fullWidth

label="Your Name"

value={user}

onChange={(e)=>setUser(e.target.value)}

sx={{

mb:2,
// "&:hover":{
// background:"skyblue"},
input:{color:"#fff"},
borderRadius:2

}}

/>




<TextField

fullWidth

label="Partner Name"

value={partner}

onChange={(e)=>setPartner(e.target.value)}

sx={{

mb:3,
input:{
color:"white"},

borderRadius:2

}}

/>




<Button

fullWidth

variant="contained"

onClick={calculation}

startIcon={<FavoriteIcon/>}

sx={{

height:40,

fontSize:"18px",

fontWeight:600,

borderRadius:"30px",

background:"#ff17b2",

"&:hover":{

background:"violet"

}

}}

>

Calculate Flames

</Button>





{result &&

<Typography

variant="h4"

textAlign="center"

sx={{

mt:4,

fontWeight:700,

fontFamily:"cursive",

fontSize:{xs:28,sm:35}

}}

>

{result}

</Typography>

}



</CardContent>

</Card>


</Box>

)

}


export default App;
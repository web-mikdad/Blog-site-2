import { Link } from "react-router";

 function About (){
    return(
       
        <div className="flex lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 justify-between gap-12 px-6 py- ">
            <div className="">
                 <div className="pt-10">
                    <h2 className="text-center">WHO AM I</h2>
                    <p className=" w-[500px] pt-3 text-center">Hi, I'm Yasin Sarkar — a dedicated and motivated Front-End Web Developer with a strong passion for building modern, responsive, and user-friendly web applications. I specialize in HTML5, Tailwind CSS, Bootstrap, JavaScript, React.js, and Next.js, and I love turning creative ideas into real-world projects. I'm experienced with tools and libraries like React Router, Context API, and localStorage, and I'm also comfortable working with backend technologies like Node.js, Express.js, Firebase, and MongoDB for full-stack development.</p>
                    
                  <div className="">
                     <ul className="flex justify-center mt-2">
                        <Link className="bg-red-900 py-2 px-3 ml-2 rounded-[5px] mt-2" to="/subpage"><li>Know More</li></Link>
                      </ul>
                  </div>
                    
                 </div>
            </div>
            <div>
               <img className="w-100 h-90 mt-10 aspect-video  rounded-xl relative hidden lg:block" src="public/img.jpg" alt="" />

            </div>
        </div>
        
    )
 }
 
 export default About;
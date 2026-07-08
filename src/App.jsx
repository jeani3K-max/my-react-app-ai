import { useState } from "react";
import ProfileCard from "./components/profileCard";
import Button from "./components/Button";

function App() {

       const [name, setName] = useState("jeffrey");
       const [count, setCount] = useState(25);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        student profile
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <ProfileCard
          name="Jeffrey"
          age={25}
          course="full stack development"
        />

      

       <div className="mt-5">
          <p className="text-xl mb-3">
             change name: {name}
          </p>
          <p className="text-xl mb-3">
           increase Age: {count}
         </p>
      
        </div>;

        <Button
          text="change name"
          onClick={() => setName("micheal")}
        />
        <Button
          text="increase Age"
          onClick={() => setCount(count + 1)}
        />
        <Button
          text="reset Age"
          onClick={() => setCount(25)}
        />
        <Button
          text="reset name"
          onClick={() => setName("jeffrey")}
        />
        
      </div>
    </div>  
  );
}        

export default App
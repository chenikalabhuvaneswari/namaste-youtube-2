//Enhanced component 

import React from 'react'

// Step 1: HOC funcion (wrapper) takes a component as an argument
const withPremiumBadge = (WrappedComponent) => {
   // Step 2: Return a NEW component
  return (props)  => {
    // Step 3: You can add extra UI, logic, or styles here
    return (
      <div className='relative'>
         {/* Extra element (badge) */}
         <div className='absolute  bg-yellow-100  text-xs px-2 m-2 rounded-md '>
            premium
         </div>
          {/* Step 4: Render the original component */}
          <WrappedComponent {...props} />
      </div>
    );
  };
};

export default withPremiumBadge;

import {LoaderCircle} from 'lucide-react'

const Loading =()=>{
        return <>
        <div className='w-full '>
      <div className="flex h-full  justify-center items-center">
      <LoaderCircle className="animate-spin w-16 h-16 text-gray-500" />
</div>
</div>
</>
    }

export default Loading;
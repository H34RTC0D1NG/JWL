import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6'
import '../../Css/Atomos/Indicator.css'

interface Indicator {

    onPrev : () => void;
    onNext : () => void;

}

function Indicator({ onPrev, onNext } : Indicator) {
    return (

        <div className = 'Indicator'>
            <button className = 'Prev' onClick = {onPrev}> <FaAngleLeft style = {{ width : '20px', height : '20px' }} /> </button>
            <button className = 'Next' onClick = {onNext}> <FaAngleRight style = {{ width : '20px', height : '20px' }} /> </button>
        </div>

    )
} export default Indicator
import './Clock.css';

/* imports date-fns package */
import {format} from 'date-fns';

/* returns date and time when function is called */
function App(){
  return (
    <div className="clock-container">
      <p className="clock-time">{format(new Date(), 'MM/dd/yyyy HH:mm')}</p>
    </div>
  );
}

/* makes the app function available to be imported to other files */
export default App;
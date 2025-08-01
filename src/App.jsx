import { Provider } from 'react-redux';
import { store } from './redux';
import UserDashboard from "./components/UserDashboard";

function App() {
  return (
    <Provider store={store}>
      <div>
        <UserDashboard />
      </div>
    </Provider>
  );
}

export default App;
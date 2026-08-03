import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import DestinationForm from "../../components/admin/DestinationForm";

function AddDestination() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-8">
          <DestinationForm
            title="Add New Destination"
            buttonText="Save Destination"
          />
        </main>
      </div>
    </div>
  );
}

export default AddDestination;
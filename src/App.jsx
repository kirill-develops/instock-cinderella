import { BrowserRouter, Switch, Route, Redirect } from "react-router-dom";

import Nav from "components/Nav/Nav";
import WarehouseAdd from "Pages/warehouses/WarehouseAdd";
import WarehouseEdit from "Pages/warehouses/WarehouseEdit";
import WarehouseDetail from "Pages/warehouses/WarehouseDetail";
import WarehouseList from "Pages/warehouses/WarehouseList";
import InventoryAdd from "Pages/inventory/InventoryAdd";
import InventoryEdit from "Pages/inventory/InventoryEdit";
import InventoryDetail from "Pages/inventory/InventoryDetail";
import InventoryList from "Pages/inventory/InventoryList";
import Footer from "components/Footer/Footer";
import "styles/App.scss";
import PageLayout from "components/PageLayout/PageLayout";
import { ROUTES } from "constants/routes";

const App = () => {
   return (
      <BrowserRouter>
         <Nav />
         <PageLayout>
            <Switch>
               <Route
                  exact
                  path={ROUTES.WAREHOUSES.ADD}
                  component={WarehouseAdd}
               />
               <Route
                  exact
                  path="/warehouses/:id/edit"
                  component={WarehouseEdit}
               />
               <Route
                  exact
                  path="/warehouses/:id"
                  component={WarehouseDetail}
               />
               <Route
                  exact
                  path={ROUTES.WAREHOUSES.LIST}
                  component={WarehouseList}
               />
               <Route
                  exact
                  path={ROUTES.INVENTORY.ADD}
                  component={InventoryAdd}
               />
               <Route
                  exact
                  path="/inventory/:id/edit"
                  component={InventoryEdit}
               />
               <Route
                  exact
                  path="/inventory/:id"
                  component={InventoryDetail}
               />
               <Route
                  exact
                  path={ROUTES.INVENTORY.LIST}
                  component={InventoryList}
               />
               <Redirect
                  exact
                  from="/"
                  to={ROUTES.WAREHOUSES.LIST}
               />
            </Switch>
         </PageLayout>
         <Footer />
      </BrowserRouter>
   );
};

export default App;

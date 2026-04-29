---
description: How to migrate legacy AngularJS list pages to the new 'Golden Template' layout with UGT and responsive designs.
---

# AngularJS Legacy to Golden Template Migration Guide

When requested to upgrade an existing legacy page (like `taxes.html` or `sizes.html`) to the new UI Template format, strictly follow these universal transformations:

## Step 1: File Location
- Copy the target file from the root folder (e.g. `sizes.html`) into the `template/` folder (e.g. `template/sizes.html`).
- All edits must happen inside the `template/` directory.

## Step 2: Head & CSS Replacements
Replace the legacy `<link href="theme/slateblue.css" rel="stylesheet">` (and any inline styles inside `<style>`) with the modern stack block:
```html
    <link href="css/bootstrap.min.css" rel="stylesheet">
    <link href="css/font-awesome.min.css" rel="stylesheet">
    <link href="theme/modern-theme.css" rel="stylesheet">
    
    <!-- Premium Typography & Icons -->
    <link rel="stylesheet" href="userguide/css/outfit.css">
    <link rel="stylesheet" href="userguide/css/font_awesome.css">
    <link rel="stylesheet" href="userguide/css/material_icons.css">

    <!-- UGT Core Styles -->
    <link rel="stylesheet" href="userguide/css/ugt.css">
    <script src="js/angular.min.js"></script>
```

## Step 3: Main Container & UGT Project Code
Add the Universal UGT target config. Replace the container inline styles with our `padding` modifiers.
```html
    <!-- User Guided Tour Configuration: ALWAYS Table_Tour_01 for list views -->
    <script>window.UGT_PROJECT_CODE = 'Table_Tour_01';</script>

    <div ng-controller="[TARGET_CONTROLLER_NAME]" class="container-fluid mnsp_sub_main_container" style="background-color: #f4f5f7 !important; padding-top: 12px !important; padding-bottom: 0 !important;" ng-click="dismissMenu($index)">
```

## Step 4: Top Action Row & Title Headers
Replace the entire top container block (`<div class="row mnsp-bg-primary">` through its closing tag) with the new standard Action Row layout.
- Ensure `K_xxxTotalItems` matches the controller array variables.
- Add standard IDs `ugt-new-btn`, `ugt-filters-btn`, `ugt-status-filter`, `ugt-global-search`, `ugt-display-options`, `ugt-refresh-btn`.

## Step 5: Beautiful Pagination Row
Locate the second row containing `mnsp-border-primary` and `uib-collapse="isCollapsedTable"`. **Replace it inside `row mt-2 mb-0 w-100 mx-0`** with the standard Card layout:
```html
        <div class="row mt-2 mb-0 w-100 mx-0">
            <div class="col-sm-12 col-md-12 p-0 mnsp-table-wrapper-card" ng-cloak ng-show="currentView === 'list'">
                <!-- Beautiful Top Pagination Header -->
                <div class="card-header border-bottom d-flex justify-content-between align-items-center py-2 px-4" style="border-radius: 8px 8px 0 0; background-color: #ffffff !important; border-bottom: 1px solid #e5e7eb !important; border-top: none; border-left: none; border-right: none;" ng-cloak ng-show="[TOTAL_ITEMS_VARIABLE] > 0">
                    <div class="d-flex align-items-center text-muted" style="font-size: 0.85rem; font-weight: 500;">
                        <span class="mr-2">Records:</span>
                        <input class="form-control text-center text-muted mr-3" style="width: 55px; height: 30px; font-weight: 600; padding: 0 4px; border-radius: 6px; border: 1px solid #d1d5db; background-color: #f8f9fa;" ng-model="recordsShowing" ng-change="[CHANGE_RECORD_FUNCTION]()" ng-model-options="{ debounce: 500 }" type="number">
                        <span>Showing {{ ((CurrentPage - 1) * recordsShowing) + 1 }} to {{ CurrentPage * recordsShowing > [TOTAL_ITEMS_VARIABLE] ? [TOTAL_ITEMS_VARIABLE] : CurrentPage * recordsShowing }} of {{ [TOTAL_ITEMS_VARIABLE] }}</span>
                    </div>
                    <div class="custom-pagination-wrapper" style="box-shadow: none; border: 1px solid #e5e7eb !important;">
                        <ul uib-pagination total-items="[TOTAL_ITEMS_VARIABLE]" items-per-page="recordsShowing"
                            ng-model="CurrentPage" max-size="maxpageSize" class="pagination-sm"
                            ng-change="[PAGE_CHANGED_FUNCTION]()" boundary-link-numbers="true" previous-text="‹" next-text="›"
                            rotate="false"></ul>
                    </div>
                </div>
                <div id="table_divHt" class="text-nowrap w-100" style="overflow-y: auto;">
```

## Step 6: Clean specific Table Headers (`<th>`)
- Remove ANY `<input...>` tags residing underneath logic table columns to clean the UI.
- Apply `style="color:#475569 !important;"` to the `<a>` heading tags instead of `text-light` (since the background is now white).
- Swap `<thead class="mnsp-bg-tertiary tableFixHead">` to `<thead class="tableFixHead">`.

## Step 7: Update Action Icons inside `<tbody>`
Update the drag handle and action view icons for individual rows to match the UGT mapping:
```html
<td style="cursor: move;"><i id="ugt-drag-handle-{{$index}}" class="fa fa-bars ml-2" style="color:#d1d5db; font-size:1.2rem;"></i></td>
<td ng-click="$event.stopPropagation()" ng-cloak ng-show="defaultCheckbox['edit']">
    <button id="ugt-action-menu-{{$index}}" class="btn mnsp-table-options-btn btn-sm" ng-click="toggleTableMenu(item, $index)" tooltip-placement="right" uib-tooltip="Record Operations"><i class="fa fa-plus"></i></button>
<!-- Dropdown list follows -->
```

## Step 8: Setup Mock Data Script
Locate where the frontend data API call occurs (usually a function ending in `loadModalList`). Ensure that the `MockData/js/[FILENAME].js` script is imported, right before the controller definition:

```html
    <script src="MockData/js/[FILENAME].js"></script>
    <script>
        app.controller("[TARGET_CONTROLLER_NAME]", ...
```

Then within the `loadModalList` function, you must bypass the external API by literally replacing the `server.upload(...)` request (or similar) with the local static mock variable. 

**Old Code (To Be Removed):**
```javascript
            $scope.[CONTROLLER_PREFIX]loadModalList = function (data) {
                $rootScope.ShowLoader = true;
                server.upload("document_managements_api/get_list", data, function (response) {
                    if (response.data.success === true && response.data.content.Result == true) {
                        $scope.tableData = response.data.content.Data.list;
                        // ...
```

**New Code (Exact Replacement):**
```javascript
            $scope.[CONTROLLER_PREFIX]loadModalList = function (data) {
                $rootScope.ShowLoader = true;
                setTimeout(function () {
                    $scope.$apply(function () {
                        var response = {data: mock[FILENAME]Data};
                        $rootScope.ShowLoader = false;
                        if (response.data.success === true && response.data.content.Result == true) {
                            $scope.tableData = response.data.content.Data.list;
                            // ...
```
Ensure you close the `$scope.$apply(function () { ... });` and `setTimeout(function() { ... }, 100);` blocks at the end of the `if/else` statement.

## Step 9: Inject UGT Module
At the very end of the `.html` file, explicitly right before the closing `</body>` tag, inject the UGT wrapper setup script:
```html
    <!-- User Guide Application JS -->
    <script src="userguide/js/ugt.js"></script>
</body>
```

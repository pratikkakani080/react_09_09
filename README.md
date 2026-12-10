Project setup
Folder structure
Global / Local Variable and functions
Props
Navigate through route (best if two routes)
State uplifting (best if two components in same route)
Callback function (if two components in same route)
Hooks - basic functionalities
    (rules of hooks)
        - should be called under functional component only
        - should be called at the top of the component
        - hooks must be start with the keyword 'use'
        - hooks should not be called in infinite loops
        - do not define hooks inside one another


DOM manipulation
document.getElementById()
document.getElementsByTagName()
document.getElementsByClassName()
document.querySelector()
document.querySelectorAll()

React Hooks
useState - temporary data storage
useEffect - to handle side effects
useContext - contextAPI - global state management / Redux / Zustand
useRef
useMemo - to cache the value
useCallback - to cache a function
memo - to cache full component

// redux hooks
useDispatch - to pass data from component to reducer
useSelector - to fetch data from store to component

fetchAPI
CRUD operation
C - Create - POST
R - Read - GET
U - Update - PUT / PATCH
D - Delete - DELETE 

LifeCycle of a component
Mounting
Updating
Unmounting

render - to show something on DOM (Document object modal)

?? - null / undefined
|| - true / false

null - false
undefined - false
"" - false
0 - false

Redux
Graph ql ( dummy servers: https://www.apollographql.com/blog/8-free-to-use-graphql-apis-for-your-projects-and-demos )
Testing
Run `npm test` to execute the Jest and React Testing Library component tests.
Run `npm run test:watch` to rerun tests as files change.

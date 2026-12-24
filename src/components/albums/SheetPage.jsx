/* A page that gets its picture when its sheet is two away from the open one, so a long
   album doesn't load at once. The open sheet comes through context, because new children
   would restart the book. Not loading="lazy": the library first lays out every page as
   visible, so the browser may load them all. */
import React, { createContext, forwardRef, useContext } from 'react'
import AlbumPage from './AlbumPage'

const OpenSheetIndex = createContext(0)
export const OpenSheetProvider = ({ value, children }) => <OpenSheetIndex.Provider value={value}>{children}</OpenSheetIndex.Provider>

const SheetPage = forwardRef(function SheetPage({ sheet, src, ...page }, ref) {
  return <AlbumPage ref={ref} {...page} src={sheet <= useContext(OpenSheetIndex) + 2 ? src : undefined} />
})

export default SheetPage

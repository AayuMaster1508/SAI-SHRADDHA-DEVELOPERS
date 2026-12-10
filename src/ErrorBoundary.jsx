import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props){super(props);this.state={failed:false}}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(error){console.error('Application rendering error:',error?.message||'unknown error')}
  render(){if(this.state.failed)return <main className="app-error"><p className="eyebrow">SAI SHRADDHA DEVELOPERS</p><h1>We couldn’t load this page.</h1><p>Please try again. If the problem continues, return home and come back in a moment.</p><button className="button" onClick={()=>window.location.reload()}>Try again</button></main>;return this.props.children}
}

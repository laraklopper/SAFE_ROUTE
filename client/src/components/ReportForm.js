import React, { useState } from 'react'
import '../styles/componentsCss/ReportForm.css'
import '../styles/componentsCss/FormSetup.css'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';

export default function ReportForm() {
    const [addAlertData, setAddAlertData] = useState()
  return (
    <form id='reportForm'>
        <div id='formHeaingBlock'>
            <h3 id='formHeading'>REPORT INCIDENT</h3>
        </div>

    </form>
  )
}

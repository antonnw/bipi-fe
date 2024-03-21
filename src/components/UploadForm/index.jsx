import './style.css'

import { IoCloudUploadOutline } from "react-icons/io5";


export function UploadForm(props) {
  const { selectedFile, handleUploadChange, isUploading, acceptedFile = 'image/*,.pdf,.doc,.docx' } = props;

  return (
    <div className='upload-form--container'>
      <input type="file" name='attachment_file' className='' onChange={handleUploadChange} accept={acceptedFile} disabled={isUploading} />
      <div className='upload-form--content'>
        
        {selectedFile 
          ? 
            <span>File Uploading...</span>
          : <>
              <IoCloudUploadOutline style={{ width: '50px', height: '50px' }} />
              <h3 className='label'>Drag & Drop File or <span>Choose File</span></h3>
            </> 
          }
      </div>
    </div>
  )
}
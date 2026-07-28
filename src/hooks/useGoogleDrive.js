import { useState, useEffect } from "react";
import { CONNECTOR_IDS } from "@/lib/connectors";
import { getConnectorToken } from "@/lib/connectorToken";

export function useGoogleDrive() {
  const [files, setFiles] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    async function fetchFiles() {
      const accessToken = await getConnectorToken(CONNECTOR_IDS.googledrive);
      if (!accessToken) return;
      setConnected(true);

      try {
        // Locate the Hearth/ folder
        const folderQuery = new URLSearchParams({
          q: "name='Hearth' and mimeType='application/vnd.google-apps.folder' and trashed=false",
          fields: "files(id)",
        });
        const folderRes = await fetch(
          `https://www.googleapis.com/drive/v3/files?${folderQuery}`,
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        const folderData = await folderRes.json();
        const folderId = folderData.files?.[0]?.id;
        if (!folderId) return;

        // List files inside Hearth/
        const filesQuery = new URLSearchParams({
          q: `'${folderId}' in parents and trashed=false`,
          fields: "files(name,mimeType,modifiedTime)",
          orderBy: "modifiedTime desc",
          pageSize: "30",
        });
        const filesRes = await fetch(
          `https://www.googleapis.com/drive/v3/files?${filesQuery}`,
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        const filesData = await filesRes.json();
        setFiles(filesData.files ?? []);
      } catch {
        // drive data is bonus context — silently ignore failures
      }
    }
    fetchFiles();
  }, []);

  return { files, connected };
}

import { AppConfigurationClient } from "@azure/app-configuration";
import { useMemo, useState } from "react";

const client = new AppConfigurationClient(
  import.meta.env.VITE_AZ_CONFIG_CONN_STRING
);

function useAzConfigFeatureFlag(flagKey: string) {
  const [isEnabled, setIsEnabled] = useState(false);

  useMemo(async () => {
    if (!flagKey || !flagKey.toString().trim().length) {
      console.error("A flag key is not correct.");
    } else {
      try {
        const result = await client.getConfigurationSetting({
          key: `.appconfig.featureflag/${flagKey.toString().trim()}`,
        });
        if (result && typeof result === "object") {
            var value = JSON.parse(result.value!);
            console.log(value);
            setIsEnabled(value.enabled);
        }
      } catch (error) {
        console.error(error);
      }
    }
  }, [flagKey]);

  return { isEnabled };
}

export default useAzConfigFeatureFlag;
